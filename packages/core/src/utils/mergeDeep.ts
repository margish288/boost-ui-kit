// packages/core/src/utils/mergeDeep.ts

export function mergeDeep<T>(target: T, source: Partial<T>): T {
  const output = { ...target };

  for (const key in source) {
    if (
      Object.prototype.hasOwnProperty.call(source, key) &&
      typeof source[key] === "object" &&
      source[key] !== null &&
      !Array.isArray(source[key])
    ) {
      output[key] = mergeDeep(target[key], source[key]);
    } else {
      output[key] = source[key] as T[Extract<keyof T, string>];
    }
  }

  return output;
}
