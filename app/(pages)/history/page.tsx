import OrderHistory from "../../components/orderHistory/OrderHistory";
import { mockOrders } from "../../data/orderHistory";

export default function Discount() {
  return (
    <section className="container mx-auto md:pl-30 md:pt-10 md:pr-10 w-full">
       <OrderHistory orders={mockOrders} />
    </section>
  );
}
