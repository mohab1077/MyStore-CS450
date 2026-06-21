declare namespace NodeJS {
  interface ProcessEnv {
    VITE_API_URL: string;
  }
}

declare const process: {
  env: NodeJS.ProcessEnv;
};

declare namespace NodeJS {
  interface ProcessEnv {
    EXPO_PUBLIC_API_URL: string;
  }
}