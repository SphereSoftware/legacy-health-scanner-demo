/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_REQUEST_ACCESS_URL?: string;
  readonly VITE_FULL_REPORT_URL?: string;
  readonly VITE_PRIVACY_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
