import UserCard from "./components/UserCard";
import ProductCard from "./components/ProductCard";
import users from "./data/users";
import products from "./data/products";

function App() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen flex flex-col gap-12">

      <div>
        <h1 className="text-2xl font-bold mb-4 text-center">Usuarios</h1>
        <div className="flex flex-col gap-6 items-center">
          {users.map((user) => (
            <UserCard
              key={user.id}
              name={user.name}
              bio={user.bio}
              image={user.image}
            />
          ))}
        </div>
      </div>

      <div>
        <h1 className="text-2xl font-bold mb-4 text-center">Productos</h1>
        <div className="flex flex-col gap-6 items-center">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              description={product.description}
              price={product.price}
              image={product.image}
            />
          ))}
        </div>
      </div>

    </div>
  );
}

export default App;
