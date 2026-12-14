import Link from "next/link";
import { formatPrice } from "@/lib/format";

export default function ProductCard({ product }) {
  const image = product.images?.[0];

  return (
    <Link href={`/product/${product._id}`} className="product-card">
      <div className="product-card__media">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt={product.name} loading="lazy" />
        ) : (
          <div className="product-card__placeholder">No image</div>
        )}
      </div>
      <div className="product-card__meta">
        <p className="product-card__brand">{product.brand || "Laced Up"}</p>
        <h3>{product.name}</h3>
        <p className="product-card__price">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}
