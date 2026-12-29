import ProductCard from "../components/Productcard";
const products = [
  {
    id: 1,
    name: "Belgian Waffle",
    price: 199,
    image: "/images/waffle.jpg"
  },
  {
    id: 2,
    name: "Chocolate Cupcake",
    price: 99,
    image: "/images/cupcakes.jpg"
  },
  {
    id: 3,
    name: "Caramel Pudding",
    price: 129,
    image: "/images/Pudding.jpg"
  },
  {
    id: 4,
    name: "Chocolate Brownie",
    price: 149,
    image: "/images/brownie.jpg"
  },
  {
    id: 5,
    name: "Pistachio Ice Cream",
    price: 179,
    image: "/images/Pistachiyo Ice Cream Bliss .jpg"
  },
  {
    id: 6,
    name: "Chocolate Cake",
    price: 199,
    image: "/images/cakes.jpg"
  }
]; 
function Home() {
  return (
    <div>
      <h1>Our Desserts</h1>

      <div>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;