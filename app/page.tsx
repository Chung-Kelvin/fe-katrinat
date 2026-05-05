import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import GroupCardProduct from "@/components/ui/group-card-product";

const products = [
  {
    id: "1",
    nameProd: "Quần Jeans Nữ Straight",
    price: 629000,
    imageUrl: "/picture.webp",
    colors: ["#4b6b8a", "#c0c0c0"],
  },
  {
    id: "2",
    nameProd: "Áo Thun Basic",
    price: 199000,
    imageUrl: "/picture.webp",
    colors: ["#000000", "#ffffff"],
  },
  {
    id: "2",
    nameProd: "Áo Thun Basic",
    price: 199000,
    imageUrl: "/picture.webp",
    colors: ["#000000", "#ffffff"],
  },
  {
    id: "2",
    nameProd: "Áo Thun Basic",
    price: 199000,
    imageUrl: "/picture.webp",
    colors: ["#000000", "#ffffff"],
  },
  {
    id: "2",
    nameProd: "Áo Thun Basic",
    price: 199000,
    imageUrl: "/picture.webp",
    colors: ["#000000", "#ffffff"],
  },
];

export default function Home() {
  let children;
  return (
    <div>
      <Header></Header>
      <main className="mb-12 mt-[-100px] space-y-12 px-2 lg:mb-16 lg:mt-[-68px] lg:space-y-16 lg:px-12">
        <GroupCardProduct products={products}/>
        <GroupCardProduct products={products}/>
        <GroupCardProduct products={products}/>
      </main>
      <Footer></Footer>
    </div>
  );
}
