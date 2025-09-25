export default function ProductsPage() {
  // Products ki list
  const products = [
    { id: 1, name: "iPhone 15", price: 1200, image: "/iii.jpeg" },
    { id: 2, name: "Samsung Galaxy S23", price: 1000, image: "/iii.jpeg" },
    { id: 3, name: "Dell Laptop", price: 1500, image: "/lap.jpeg" },
    { id: 4, name: "MacBook Pro", price: 2000, image: "/mdm.jpeg" },
    { id: 5, name: "Headphones", price: 200, image: "/pst.jpeg" },
    { id: 6, name: "Smart Watch", price: 300, image: "/tps.jpeg" },
  ];

  return (
    <div className="p-6">
      {/* Heading */}
      <h1 className="text-3xl font-bold mb-6 text-center">Products</h1>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg shadow p-4 text-center"
          >
            {/* Image */}
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-40 object-cover mb-4 rounded"
            />
            {/* Name */}
            <h2 className="text-xl font-semibold">{product.name}</h2>
            {/* Price */}
            <p className="text-gray-600">${product.price}</p>
            {/* Button */}
            <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              Cart me dalain
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
