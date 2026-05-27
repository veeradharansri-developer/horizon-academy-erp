import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['localhost:3000', '192.168.42.1:3000', 'localhost', '192.168.42.1'],
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
