declare module './server/index.mjs' {
  import type { Connect } from 'vite';
  export function createEnquiryRouter(): Connect.NextHandleFunction;
}
