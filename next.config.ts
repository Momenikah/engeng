import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Bundel mandiri untuk Docker: hanya menyalin node_modules yang benar-benar
  // dipakai, sehingga image jauh lebih kecil.
  output: "standalone",
};

export default nextConfig;
