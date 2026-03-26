/* ============================================
   Page Produit — marbre-thala
   ============================================ */

import type { Metadata } from "next";
import { getProductBySlug } from "@/data/products";
import ProductPage from "@/components/product/ProductPage";

const product = getProductBySlug("marbre-thala")!;

export const metadata: Metadata = {
  title: product.seo.title,
  description: product.seo.description,
  keywords: product.seo.keywords,
};

export default function MarbreThalaPage() {
  return <ProductPage slug="marbre-thala" />;
}
