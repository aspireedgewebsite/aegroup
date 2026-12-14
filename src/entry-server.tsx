/** Server entry, used only at build time by scripts/postbuild.mjs. */
import { PassThrough } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";

export { llmsFullTxt, llmsTxt } from "@/data/llms";
export { SITE_URL, notFoundPage, ogImage, pageImages, pages, renderHead } from "@/data/seo";
export { embedUrl, thumbnail, videos } from "@/data/videos";
export { listTodos } from "@/data/site-facts";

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
