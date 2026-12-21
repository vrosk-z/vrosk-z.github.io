import indexHtml from "../index.html";

const port = Number(process.env.PORT ?? "4174");

const server = Bun.serve({
  port,
  routes: {
    "/": indexHtml,
  },
  development: {
    hmr: true,
    console: true,
  },
});

process.stdout.write(`vrosk-z.github.io running at ${server.url.toString()}\n`);
