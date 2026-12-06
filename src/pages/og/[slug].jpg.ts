import type { APIRoute, GetStaticPaths } from "astro";
import type { ImageMetadata } from "astro";
import path from "path";
import sharp from "sharp";
import housingLandscapeImg from "../../assets/images/housing-landscape.webp";
import landscapeXxlImg from "../../assets/images/landscape_xxl.jpeg";
import protectorThangkaImg from "../../assets/images/raudrantaka-dzamthang-thangka.webp";
import kalachakraEmblemImg from "../../assets/images/kalachakra-emblem.webp";
import taranathaThangkaImg from "../../assets/images/taranatha-dzamthang-thangka.webp";
import refugeTreeImg from "../../assets/images/jonang-refuge-tree.webp";

/** Portrait hero images padded to a 1200x630 Monastic Maroon social card canvas. */
export const PORTRAIT_OG_SOURCES: Record<string, { image: ImageMetadata; filePath: string }> = {
  monastery: {
    image: housingLandscapeImg,
    filePath: "src/assets/images/housing-landscape.webp",
  },
  introduction: {
    image: landscapeXxlImg,
    filePath: "src/assets/images/landscape_xxl.jpeg",
  },
  doctrine: {
    image: protectorThangkaImg,
    filePath: "src/assets/images/raudrantaka-dzamthang-thangka.webp",
  },
  kalachakra: {
    image: kalachakraEmblemImg,
    filePath: "src/assets/images/kalachakra-emblem.webp",
  },
  curriculum: {
    image: taranathaThangkaImg,
    filePath: "src/assets/images/taranatha-dzamthang-thangka.webp",
  },
  teachers: {
    image: refugeTreeImg,
    filePath: "src/assets/images/jonang-refuge-tree.webp",
  },
};

export const getStaticPaths: GetStaticPaths = () => {
  return Object.keys(PORTRAIT_OG_SOURCES).map((slug) => ({
    params: { slug },
  }));
};

export const GET: APIRoute = async ({ params }) => {
  const slug = params.slug;
  const entry = slug ? PORTRAIT_OG_SOURCES[slug] : undefined;
  if (!entry) {
    return new Response("Not found", { status: 404 });
  }

  const buffer = await sharp(path.resolve(entry.filePath))
    .resize(1200, 630, {
      fit: "contain",
      position: "center",
      background: "#500c0e",
    })
    .jpeg({ quality: 84, mozjpeg: true })
    .toBuffer();

  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "image/jpeg",
    },
  });
};
