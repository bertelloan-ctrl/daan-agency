import type { NextConfig } from "next";

/**
 * PREVIEW_EXPORT=1 genera una versión estática en /out para la vista previa.
 * En Vercel (producción) se usa la configuración normal.
 */
const preview = process.env.PREVIEW_EXPORT === "1";

const nextConfig: NextConfig = preview
  ? { output: "export", images: { unoptimized: true } }
  : {
      images: { formats: ["image/avif", "image/webp"] },
      async headers() {
        return [
          {
            // Videos e imágenes: caché larga. Si reemplazas un archivo, cámbiale el nombre.
            source: "/assets/:path*",
            headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
          },
        ];
      },
    };

export default nextConfig;
