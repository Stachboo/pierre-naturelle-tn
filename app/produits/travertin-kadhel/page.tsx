/* ============================================
   Page Produit — travertin-kadhel
   ============================================ */

import type { Metadata } from "next";
import { getProductBySlug } from "@/data/products";
import ProductPage from "@/components/product/ProductPage";

const product = getProductBySlug("travertin-kadhel")!;

export const metadata: Metadata = {
  title: product.seo.title,
  description: product.seo.description,
  keywords: product.seo.keywords,
};

export default function TravertinKadhelPage() {
  return <ProductPage slug="travertin-kadhel" />;
}
