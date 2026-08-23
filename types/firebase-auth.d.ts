// The Firebase JS SDK ships a React Native build with `getReactNativePersistence`
// (see node_modules/@firebase/auth/dist/*/index.rn.d.ts), but its public package.json
// "exports" map only points TypeScript at the browser/node typings, so this named
// export is missing from `firebase/auth`'s declarations even though it exists at runtime.
import 'firebase/auth';

declare module 'firebase/auth' {
    export function getReactNativePersistence(storage: unknown): Persistence;
}
