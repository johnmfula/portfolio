/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BASE_PATH?: string;
  readonly VITE_CONTACT_FORM_ENDPOINT?: string;
  readonly VITE_EMAIL_GATEWAY_CORS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
