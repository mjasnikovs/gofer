import assert from 'node:assert/strict'
import {test} from 'node:test'
import {extractCommand} from './extract-archive.mjs'

test('Windows unpacks with the system tar, never one found on PATH', () => {
    const [command, args] = extractCommand('zip', 'C:\\t\\node', 'C:\\t', 'win32', {
        SystemRoot: 'C:\\Windows'
    })
    assert.equal(command, 'C:\\Windows\\System32\\tar.exe')
    assert.deepEqual(args, ['-xf', 'C:\\t\\node', '-C', 'C:\\t'])
})

test('Windows without SystemRoot names what is missing', () => {
    assert.throws(() => extractCommand('zip', 'a', 'b', 'win32', {}), /SystemRoot/u)
})

test('a zip elsewhere goes to unzip and a tarball to tar', () => {
    assert.deepEqual(extractCommand('zip', 'a.zip', 'out', 'linux'), [
        'unzip',
        ['-q', '-o', 'a.zip', '-d', 'out']
    ])
    assert.deepEqual(extractCommand('tar.xz', 'a', 'out', 'darwin'), [
        'tar',
        ['-xJf', 'a', '-C', 'out']
    ])
})
