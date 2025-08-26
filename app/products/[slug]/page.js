// app/products/[slug]/page.js (Server Component)
import { allProducts } from '@/lib/productData'; // static array or from a CMS/file
import DetailClient from '@/components/DetailClient';

export async function generateStaticParams() {
  return allProducts.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailPage({ params }) {
  const product = allProducts.find((p) => p.slug === params.slug); // or fetch from DB/API

  if (!product) {
    return <div className="p-10 text-center text-gray-500">Product not found.</div>;
  }

  return (
    <DetailClient product={product} />
  );
}
