import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const input = process.argv[2];
const example = ['MinimalPlugin', 'GameRewind'].includes(input);
if (!example && !input?.endsWith('.csproj')) {
  throw new Error('Expected MinimalPlugin, GameRewind or the path to a .csproj');
}
const project = example ? path.resolve('examples/plugins', input, `${input}.csproj`) : path.resolve(input);
const name = path.basename(project, '.csproj');
const destination = path.resolve('artifacts/examples');
fs.mkdirSync(destination, {recursive: true});
// Avoid mixing files from different builds, including removed dependencies.
const output = fs.mkdtempSync(path.join(destination, 'staging-'));

function run(command, args) {
  const result = spawnSync(command, args, {stdio: 'inherit'});
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} failed (${result.status})`);
}

try {
  run('dotnet', ['build', project, '-c', 'Release', '-o', output]);
  const manifest = JSON.parse(fs.readFileSync(path.join(output, 'manifest.json'), 'utf8').replace(/^\uFEFF/, ''));
  if (typeof manifest.version !== 'string' || !/^[0-9]+\.[0-9]+\.[0-9]+(?:[-+][0-9A-Za-z.+-]+)?$/.test(manifest.version)) {
    throw new Error('Expected a version such as 1.0.0 in manifest.json');
  }
  const file = path.join(destination, `${name}-${manifest.version}.frplugin`);
  const packer = fileURLToPath(new URL('./pack-plugin.py', import.meta.url));
  run(process.env.PYTHON ?? 'python', [packer, output, file]);
} finally {
  fs.rmSync(output, {recursive: true, force: true});
}
