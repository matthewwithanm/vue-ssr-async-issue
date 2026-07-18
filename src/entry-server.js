import { renderToString } from "@vue/server-renderer";
import { createVueApp } from "./app";

export async function render(_url, _manifest) {
  const { app } = createVueApp();
  const appHtml = await renderToString(app);

  return { appHtml, head: "" };
}
