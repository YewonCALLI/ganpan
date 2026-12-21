/** @type {import('next').NextConfig} */
const nextConfig = {};

// module.exports = nextConfig;
module.exports = {
  env: {
    NEXT_PUBLIC_SUPABASE_URL: "https://cjgqfjeguxufdwyzznhc.supabase.co",
    NEXT_PUBLIC_SUPABASE_ANON_KEY: "sb_publishable_wHcm7tSVMzi_bu1QGWTm5w_izK9Z_8X",
    NEXT_PUBLIC_STORAGE_BUCKET: "imgbox_ver3",
  },
  output: "standalone",
  experimental: {
    appDir: true,
  },
};
