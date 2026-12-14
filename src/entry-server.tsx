/** Server entry, used only at build time by scripts/postbuild.mjs. */
import { PassThrough } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";

export { SITE_URL, notFoundPage, pages, renderHead } from "@/data/seo";

export const render = (url: string) =>
  new Promise<string>((resolve, reject) => {
    const stream = new PassThrough();
    const chunks: Buffer[] = [];
    stream.on("data", (c) => chunks.push(c));
    stream.on("end", () => resolve(Buffer.concat(chunks).toString("utf-8")));
    const { pipe } = renderToPipeableStream(
      <StaticRouter location={url} future={{ v7_relativeSplatPath: true }}>
        <App />
      </StaticRouter>,
      {
        // Keep lazy routes inline instead of streaming them in with inline scripts
        progressiveChunkSize: Number.MAX_SAFE_INTEGER,
        onAllReady: () => pipe(stream),
        onError: reject,
      },
    );
  });
