import OrderHistory from "../components/orderHistory/OrderHistory";
import { mockOrders } from "../data/orderHistory";

export default function Discount() {
  return (
    <section className="h-full">
       <OrderHistory orders={mockOrders} />
    </section>
  );
}
