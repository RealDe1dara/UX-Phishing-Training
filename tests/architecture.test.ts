import assert from 'node:assert/strict'
import {existsSync, readdirSync, readFileSync} from 'node:fs'
import {dirname, join, relative, resolve, sep} from 'node:path'
import {test} from 'node:test'
import {fileURLToPath} from 'node:url'
import ts from 'typescript'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const src = join(root, 'src')
const config = ts.readConfigFile(join(root, 'tsconfig.json'), ts.sys.readFile)
assert.equal(config.error, undefined)
const {options, errors} = ts.parseJsonConfigFileContent(config.config, ts.sys, root)
assert.deepEqual(errors, [])
const sourcePath = (file: string) => relative(src, file).split(sep).join('/')

function sourceFiles(directory: string): string[] {
    return readdirSync(directory, {withFileTypes: true}).flatMap((entry) => {
        const path = join(directory, entry.name)
        return entry.isDirectory() ? sourceFiles(path) : /\.tsx?$/.test(path) ? [path] : []
    })
}

// Parse syntax rather than matching text, including type-only and lazy dependencies.
function moduleSpecifiers(file: string, text: string): string[] {
    const ast = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true)
    const imports: string[] = []
    const add = (node: ts.Node | undefined) => {
        if (node && ts.isStringLiteralLike(node)) imports.push(node.text)
    }
    const visit = (node: ts.Node) => {
        if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) add(node.moduleSpecifier)
        if (
            ts.isImportEqualsDeclaration(node) &&
            ts.isExternalModuleReference(node.moduleReference)
        )
            add(node.moduleReference.expression)
        if (ts.isImportTypeNode(node) && ts.isLiteralTypeNode(node.argument))
            add(node.argument.literal)
        if (
            ts.isCallExpression(node) &&
            (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
                (ts.isIdentifier(node.expression) && node.expression.text === 'require'))
        )
            add(node.arguments[0])
        ts.forEachChild(node, visit)
    }
    visit(ast)
    return imports
}

function resolveImport(from: string, specifier: string): string | undefined {
    const resolved = ts.resolveModuleName(specifier, from, options, ts.sys).resolvedModule
    if (resolved) return resolve(resolved.resolvedFileName)
    if (!specifier.startsWith('.') && !specifier.startsWith('@/')) return undefined
    const asset = specifier.startsWith('@/')
        ? resolve(src, specifier.slice(2))
        : resolve(dirname(from), specifier)
    const path = asset.split('?')[0]
    assert.ok(existsSync(path), `${sourcePath(from)}: unresolved import ${specifier}`)
    return path
}

const files = sourceFiles(src)
const graph = new Map(
    files.map((file) => [
        file,
        moduleSpecifiers(file, readFileSync(file, 'utf8'))
            .map((specifier) => resolveImport(file, specifier))
            .filter((target): target is string => target !== undefined),
    ]),
)

function boundaryViolation(from: string, to: string): string | undefined {
    const owner = from.match(/^features\/([^/]+)\//)?.[1]
    const destination = to.match(/^features\/([^/]+)\//)?.[1]
    if (destination && owner !== destination && to !== `features/${destination}/index.ts`)
        return `${from} must access ${destination} through features/${destination}/index.ts: ${to}`
    if (owner && /^(app|pages|layouts)\//.test(to))
        return `${from} must not depend on the application composition layer: ${to}`
    if (
        /^(components|services|hooks|utils|types)\//.test(from) &&
        /^(features|app|pages|layouts)\//.test(to)
    )
        return `${from} must remain domain-agnostic: ${to}`
    return undefined
}

function findCycle(dependencies: Map<string, string[]>): string[] | undefined {
    const visited = new Set<string>()
    const active = new Set<string>()
    const stack: string[] = []
    const visit = (file: string): string[] | undefined => {
        if (active.has(file)) return [...stack.slice(stack.indexOf(file)), file]
        if (visited.has(file)) return undefined
        visited.add(file)
        active.add(file)
        stack.push(file)
        for (const target of dependencies.get(file) ?? []) {
            const cycle = visit(target)
            if (cycle) return cycle
        }
        stack.pop()
        active.delete(file)
        return undefined
    }
    for (const file of dependencies.keys()) {
        const cycle = visit(file)
        if (cycle) return cycle
    }
    return undefined
}

test('app, layouts, pages and other external consumers use feature public barrels', () => {
    const violations = [...graph].flatMap(([from, targets]) =>
        targets.flatMap((target) => {
            const violation = boundaryViolation(sourcePath(from), sourcePath(target))
            return violation ? [violation] : []
        }),
    )
    assert.deepEqual(violations, [])
})

test('source dependency graph has no cycles, including type-only imports and re-exports', () => {
    const cycle = findCycle(graph)
    assert.equal(cycle, undefined, cycle?.map(sourcePath).join(' -> '))
})

test('boundary checks reject deep relative/alias targets and cross-feature internals', () => {
    const from = join(src, 'pages', 'Example.tsx')
    for (const request of [
        '../features/training/domain/scoring',
        '@/features/training/domain/scoring',
    ]) {
        const to = sourcePath(resolveImport(from, request)!)
        for (const consumer of ['pages/Example.tsx', 'app/App.tsx', 'layouts/MainLayout.tsx'])
            assert.ok(boundaryViolation(consumer, to))
    }
    assert.ok(
        boundaryViolation(
            'features/other/components/Example.tsx',
            'features/training/domain/scoring.ts',
        ),
    )
    assert.equal(boundaryViolation('pages/Example.tsx', 'features/training/index.ts'), undefined)
    assert.equal(
        boundaryViolation('features/other/index.ts', 'features/training/index.ts'),
        undefined,
    )
    assert.equal(
        boundaryViolation(
            'features/training/components/Example.tsx',
            'features/training/domain/scoring.ts',
        ),
        undefined,
    )
    assert.ok(boundaryViolation('components/Button.tsx', 'features/training/index.ts'))
})

test('dependency scanning includes lazy imports, type imports and re-exports; detects cycles', () => {
    assert.deepEqual(
        moduleSpecifiers(
            'fixture.ts',
            `
    import type { A } from './a'
    export { B } from './b'
    export * from './c'
    const lazy = import('./d')
    type E = import('./e').E
    const f = require('./f')
    // import './ignored'
  `,
        ),
        ['./a', './b', './c', './d', './e', './f'],
    )
    assert.deepEqual(
        findCycle(
            new Map([
                ['a', ['b']],
                ['b', ['c']],
                ['c', ['a']],
            ]),
        ),
        ['a', 'b', 'c', 'a'],
    )
    assert.deepEqual(findCycle(new Map([['a', ['a']]])), ['a', 'a'])
    assert.equal(
        findCycle(
            new Map([
                ['a', ['b', 'c']],
                ['b', ['c']],
                ['c', []],
            ]),
        ),
        undefined,
    )
})
