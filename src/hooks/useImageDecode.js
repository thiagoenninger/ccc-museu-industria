import { useEffect, useState } from "react";

export function decodeImage(src) {
  const image = new Image();
  image.src = src;
  if (typeof image.decode === "function") return image.decode();
  return new Promise((resolve, reject) => {
    image.onload = () => resolve();
    image.onerror = () => reject(new Error(`Falha ao carregar ${src}`));
  });
}

export function useImageDecode(src) {
  const [result, setResult] = useState({ src, status: " loading" });

  useEffect(() => {
    let current = true;
    decodeImage(src).then(
        () => current && setResult({ src, status: 'ready'}),\
        () => current && setResult({src, status: 'error'}),
    );
    return () => {
        current = false;
    }
  }, [src]);

  return result.src === src ? result.status : 'loading';
}
