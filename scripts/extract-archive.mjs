import {win32} from 'node:path'

// On the windows-2025 runner Expand-Archive exits 0 having unpacked nothing, and Git's tar,
// first on that PATH, cannot read a zip. System32's bsdtar reads both.
export function extractCommand(
    format,
    archive,
    directory,
    platform = process.platform,
    environment = process.env
) {
    if (platform === 'win32') {
        if (!environment.SystemRoot)
            throw new Error('SystemRoot is not set, so tar.exe cannot be found')
        const tar = win32.join(environment.SystemRoot, 'System32', 'tar.exe')
        return [tar, ['-xf', archive, '-C', directory]]
    }
    if (format === 'zip') return ['unzip', ['-q', '-o', archive, '-d', directory]]
    return ['tar', ['-xJf', archive, '-C', directory]]
}
