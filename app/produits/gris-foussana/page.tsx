/* ============================================
   Page Produit — gris-foussana
   ============================================ */

import type { Metadata } from "next";
import { getProductBySlug } from "@/data/products";
import ProductPage from "@/components/product/ProductPage";

const product = getProductBySlug("gris-foussana")!;

export const metadata: Metadata = {
  title: product.seo.title,
  description: product.seo.description,
  keywords: product.seo.keywords,
};

export default function GrisFoussanaPage() {
  return <ProductPage slug="gris-foussana" />;
}
