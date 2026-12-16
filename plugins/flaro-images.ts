import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";

/**
 * Exposes `virtual:flaro-images`: the list of files currently in
 * public/images. Components only render an <img> for files that exist, so
 * missing optional photos show a designed placeholder instead of a 404.
 *
 * Dev server: adding or removing a file in public/images reloads the page.
 * Build: the list is fixed at build time, so rebuild after adding photos.
 */
const VIRTUAL_ID = "virtual:flaro-images";
const RESOLVED_ID = "\0" + VIRTUAL_ID;
const IMAGE_EXT = /\.(jpe?g|png|webp|avif)$/i;

export function flaroImages(): Plugin {
  let imagesDir = "";

  const list = () =>
    fs.existsSync(imagesDir)
      ? fs.readdirSync(imagesDir).filter((f) => IMAGE_EXT.test(f)).sort()
      : [];

  return {
    name: "flaro-images",
    configResolved(config) {
      imagesDir = path.join(config.publicDir, "images");
    },
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : null;
    },
    load(id) {
      if (id !== RESOLVED_ID) return null;
      return `export const images = ${JSON.stringify(list())};`;
    },
    configureServer(server) {
      server.watcher.add(imagesDir);
      const onChange = (file: string) => {
        if (path.dirname(path.resolve(file)) !== path.resolve(imagesDir)) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.on("add", onChange);
      server.watcher.on("unlink", onChange);
    },
  };
}
