import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/ProductGallery";
import { fetchProductById } from "@/lib/api";
import { formatPrice } from "@/lib/format";

export async function generateMetadata({ params }) {
  try {
    const { id } = await params;
    const product = await fetchProductById(id);
    return {
      title: `${product.name} | Laced Up`,
      description: product.description,
    };
  } catch {
    return { title: "Product | Laced Up" };
  }
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  let product;

  try {
    product = await fetchProductById(id);
  } catch {
    notFound();
  }

  return (
    <main className="page product-detail">
      <Link href="/shop" className="back-link">
        ← Shop
      </Link>

      <div className="product-detail__layout">
        <ProductGallery images={product.images} name={product.name} />

        <div className="product-detail__info">
          <p className="product-card__brand">{product.brand}</p>
          <h1>{product.name}</h1>
          <p className="product-detail__price">{formatPrice(product.price)}</p>
          <p className="product-detail__desc">{product.description}</p>

          {product.sizes?.length > 0 && (
            <div className="size-row">
              <p>Sizes</p>
              <div className="size-chips">
                {product.sizes.map((size) => (
                  <span key={size}>{size}</span>
                ))}
              </div>
            </div>
          )}

          <p className="stock-line">
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </p>
        </div>
      </div>
    </main>
  );
}
