"use client";

import { QRCodeCanvas } from "qrcode.react";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://my-spot-caffe.vercel.app";

export default function MenuQRCode() {
  const url = `${SITE_URL}/food-menu`;

  return (
    <div style={{ background: "white", padding: 12, display: "inline-block" }}>
      <QRCodeCanvas value={url} size={220} />
    </div>
  );
}
