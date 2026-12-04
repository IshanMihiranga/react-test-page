import { useState } from "react";

/** Image with a graceful fallback if the remote source fails to load. */
export default function SmartImage({ src, alt, seed, className = "" }) {
  const fallback = `https://picsum.photos/seed/lora-${seed}/600/600`;
  const [current, setCurrent] = useState(src);
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      src={current}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => current !== fallback && setCurrent(fallback)}
      className={`${className} transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
    />
  );
}
