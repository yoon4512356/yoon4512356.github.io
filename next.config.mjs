import { withContentCollections } from "@content-collections/next";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // GitHub Pages는 정적 호스팅이라 static export로 빌드합니다.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // 레포 이름이 <아이디>.github.io 이므로 basePath는 필요 없습니다.
  // 다른 이름의 레포에 올릴 경우: basePath: "/레포이름"
};

// withContentCollections must be the outermost plugin
export default withContentCollections(nextConfig);
