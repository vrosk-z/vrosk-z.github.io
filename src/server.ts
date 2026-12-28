import { basename, join } from "node:path";
import indexHtml from "../index.html";

const port = Number(process.env.PORT ?? "4174");
const hostname = process.env.HOST ?? "127.0.0.1";
const fontsDir = join(import.meta.dir, "..", "public", "fonts");

const server = Bun.serve({
  hostname,
  port,
  routes: {
    "/": indexHtml,
    "/catalog": indexHtml,
    "/catalog/": indexHtml,
    "/fonts/:file": async (req) => {
      const name = basename(req.params.file);
      const mime = name.endsWith(".woff2")
        ? "font/woff2"
        : name.endsWith(".css")
          ? "text/css; charset=utf-8"
          : null;
      if (!mime) {
        return new Response("Not found", { status: 404 });
      }
      const file = Bun.file(join(fontsDir, name));
      if (!(await file.exists())) {
        return new Response("Not found", { status: 404 });
      }
      return new Response(file, {
        headers: { "content-type": mime },
      });
    },
  },
  development: {
    hmr: true,
    console: true,
  },
});

process.stdout.write(`vrosk-z.github.io running at ${server.url.toString()}\n`);
