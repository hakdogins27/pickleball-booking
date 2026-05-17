import MockCheckout from "@/components/Checkout/MockCheckout";
import { Suspense } from "react";

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div>Loading checkout...</div>}>
      <MockCheckout />
    </Suspense>
  );
}
