'use client'
import Profile from "../../components/profile/Profile";
import { mockProfile } from "../../data/profile";
import { useProducts } from "../../state/Products";

export default function Discount() {
  const products = useProducts((s) => s.products);
  
  const favorites = products.slice(0, 3);
  return (
    <section className="">
      <Profile profile={mockProfile} favoriteProducts={favorites} />
    </section>
  );
}
