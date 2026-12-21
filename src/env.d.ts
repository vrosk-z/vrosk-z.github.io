declare module "*.css" {}

declare module "*.webp" {
  const src: string;
  export default src;
}

declare module "*.html" {
  import type { HTMLBundle } from "bun";
  const bundle: HTMLBundle;
  export default bundle;
}
