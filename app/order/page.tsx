import { OrderClient } from "./order-client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "注文する — KAMITO",
  description: "KAMITO特殊名刺のサンプルセット・本発注ページ",
};

export default function OrderPage() {
  return <OrderClient />;
}
