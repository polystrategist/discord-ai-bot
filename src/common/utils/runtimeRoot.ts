import { existsSync } from 'node:fs';

type RuntimeRoot = 'dist' | 'src';

const TYPESCRIPT_EXTENSION_PATTERN = /\.ts$/u;

const state: { root: null | RuntimeRoot } = { root: null };

export const getRuntimeRoot = (): RuntimeRoot => {
  if (state.root !== null) {
    return state.root;
  }

  if (existsSync('./dist/modules')) {
    state.root = 'dist';
  } else if (existsSync('./src/modules')) {
    state.root = 'src';
  } else {
    state.root = 'dist';
  }

  return state.root;
};

export const getRuntimeModulesPath = () => `./${getRuntimeRoot()}/modules`;

export const getRuntimeEventsPath = () => `./${getRuntimeRoot()}/core/events`;

export const toRuntimeImportPath = (parentPath: string, fileName: string) => {
  const normalizedPath = parentPath.replaceAll('\\', '/');
  const runtimeRoot = getRuntimeRoot();
  const importFileName = fileName.replace(TYPESCRIPT_EXTENSION_PATTERN, '.js');

  return `${normalizedPath.replace(runtimeRoot, '../../')}/${importFileName}`;
};
