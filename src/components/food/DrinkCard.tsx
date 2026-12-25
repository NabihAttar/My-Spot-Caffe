"use client";

import { useEffect, useRef } from "react";

const LOGO = "/assets/img/my%20spot%20logo%20white.png";

export interface DrinkCardData {
  thumb: string;
  name: string;
  price: number;
  priceFull: number;
  leftInfo: string;
  rightInfo: string;
}

/** Photos the café posted on Instagram, keyed by menu name. */
const PHOTOS: Record<string, string> = {
  "oreo frappe": "/assets/img/drinks/oreo-frappe.jpg",
  "mojito": "/assets/img/drinks/mojito.jpg",
  "hot red velvet": "/assets/img/drinks/hot-red-velvet.jpg",
};

/** Only photos uploaded from the admin panel are paths/URLs; template thumbs are bare file names. */
const photoOf = (thumb: string) => (thumb?.includes("/") ? thumb : "");

const DrinkCard = ({ drink, onClose }: { drink: DrinkCardData; onClose: () => void }) => {
  const ref = useRef<HTMLDialogElement>(null);
  const photo = photoOf(drink.thumb) || PHOTOS[drink.name.trim().toLowerCase()] || "";

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className="drink-card"
      aria-label={drink.name}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      <button type="button" className="close-card" aria-label="Close" onClick={() => ref.current?.close()}>
        &times;
      </button>
      <img
        src={photo || LOGO}
        alt={drink.name}
        className={photo ? undefined : "logo"}
        onError={(e) => {
          e.currentTarget.src = LOGO;
          e.currentTarget.className = "logo";
        }}
      />
      <h3>{drink.name}</h3>
      <p>{[drink.leftInfo, drink.rightInfo].filter(Boolean).join(" · ")}</p>
      <div className="card-price">
        {Number(drink.price) > 0 && <span>${drink.price}</span>}
        {Number(drink.priceFull) > 0 && <span>${drink.priceFull}</span>}
      </div>
    </dialog>
  );
};

export default DrinkCard;
