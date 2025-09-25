 // src/app/page.tsx
import Image from "next/image";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-red-500 text-center">
      {/* Hero Section */}
      <section className="bg-blue-600 text-black py-10">
        <h1 className="text-5xl font-bold">Welcome to My Store</h1>
        <p className="mt-4 text-lg">Best products at the best prices</p>
        <button className="mt-6 px-6 py-3 bg-yellow-400 text-black rounded-lg hover:bg-yellow-300">
          Shop Now
        </button>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <h2 className="text-3xl font-semibold mb-10">Featured Products</h2>
        <div className="grid grid-cols-1 sm:yellow-cols-2 md:grid-cols-3 gap-8 px-8">
          <div className="bg-black shadow p-6 rounded-lg">
            <Image
              src="/iii.jpeg"
              alt="Product 1"
              width={3000}
              height={200}
              className="rounded-md mx-auto"
            />
            <h3 className="text-xl font-bold mt-10">Iphone"15"</h3>
            <p className="mt-2">$2000</p>
          </div>

          <div className="bg-black shadow p-6 rounded-lg">
            <Image
              src="/lap.jpeg"
              alt="Product 2"
              width={300}
              height={200}
              className="rounded-md mx-auto"
            />
            <h3 className="text-xl font-bold mt-4">lenove laptop</h3>
            <p className="mt-2">$30000</p>
          </div>

          <div className="bg-black shadow p-6 rounded-lg">
            <Image
              src="/kkk.jpeg"
              alt="Product 3"
              width={300}
              height={200}
              className="rounded-md mx-auto"
            />
            <h3 className="text-xl font-bold mt-4">supports kit</h3>
            <p className="mt-2">$9000</p>
          </div>
        </div>
      </section>
    </main>
  );
}
