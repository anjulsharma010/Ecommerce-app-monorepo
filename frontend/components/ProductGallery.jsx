"use client";

import { useState } from "react";

export default function ProductGallery({ images = [], name }) {
  const [activeImage, setActiveImage] = useState(0);
  const list = images.length ? images : [];

  return (
    <div className="product-detail__gallery">
      <div className="product-detail__main-image">
        {list[activeImage] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={list[activeImage]} alt={name} />
        ) : (
          <div className="product-card__placeholder">No image</div>
        )}
      </div>
      {list.length > 1 && (
        <div className="product-detail__thumbs">
          {list.map((src, index) => (
            <button
              key={src + index}
              type="button"
              className={index === activeImage ? "is-active" : ""}
              onClick={() => setActiveImage(index)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
