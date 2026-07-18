import { createSSRApp } from "vue";
import App from "./App.vue";

export function createVueApp() {
  const app = createSSRApp(App);
  return { app };
}
