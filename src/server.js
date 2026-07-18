import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { createServer as createViteServer } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const isProd = process.env.NODE_ENV === "production";
const port = Number(process.env.PORT) || 5173;
const base = "/";

const app = express();

let templateHtml = "";
let render = null;
let vite = null;

if (isProd) {
  templateHtml = await fs.readFile(
    path.resolve(rootDir, "dist/client/index.html"),
    "utf-8",
  );
  app.use(
    base,
    express.static(path.resolve(rootDir, "dist/client"), { index: false }),
  );
  render = (await import("../dist/server/entry-server.js")).render;
} else {
  vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "custom",
    base,
  });
  app.use(vite.middlewares);
}

app.use(async (req, res) => {
  try {
    const url = req.originalUrl.replace(base, "");

    let template = templateHtml;
    let renderFn = render;

    if (!isProd) {
      template = await fs.readFile(
        path.resolve(rootDir, "index.html"),
        "utf-8",
      );
      template = await vite.transformIndexHtml(url, template);
      renderFn = (await vite.ssrLoadModule("/src/entry-server.js")).render;
    }

    const { appHtml, head = "", blob = "{}" } = await renderFn(url);

    const html = template
      .replace("<!--ssr-head-->", head)
      .replace("<!--ssr-blob-->", blob)
      .replace("<!--ssr-outlet-->", appHtml);

    res.status(200).set({ "Content-Type": "text/html" }).end(html);
  } catch (error) {
    if (vite) {
      vite.ssrFixStacktrace(error);
    }
    console.error(error);
    res.status(500).end(error.stack);
  }
});

app.listen(port, () => {
  console.log(`SSR server running at http://localhost:${port}`);
});
