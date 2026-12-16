import { images } from "virtual:flaro-images";

const available = new Set(images);

/** True when public/images/<file> exists (checked at build/dev time). */
export const hasImage = (file: string) => available.has(file);

export const imageSrc = (file: string) => `/images/${file}`;
