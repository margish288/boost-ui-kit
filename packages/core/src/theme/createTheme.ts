// packages/core/src/theme/createTheme.ts

import { defaultTheme, Theme } from "./defaultTheme";
import { mergeDeep } from "../utils/mergeDeep";

export function createTheme(overrides?: Partial<Theme>): Theme {
  return mergeDeep(defaultTheme, overrides || {});
}
