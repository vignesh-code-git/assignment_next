import ProductList from "./components/ProductList";  // Product list component
import Carousel from "./components/Carousal";         // Ensure file name is EXACT match

export const metadata = {
  title: "My Shop",
  description: "Explore our featured products in My Shop",
  icons: "/favicon.ico",
};

export default async function Home() {
  try {
    // Fetch with error handling
    const res = await fetch("https://fakestoreapi.com/products", {
      cache: "no-store",
    });

    // If API returns non-200, handle gracefully
    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }

    const products = await res.json();

    return (
      <div style={{ padding: "2rem" }}>
        <Carousel />

        <h2 style={{ textAlign: "center", marginTop: "2rem" }}>
          Featured Products
        </h2>

        <ProductList products={products} />
      </div>
    );
  } catch (error) {
    // Prevent Vercel SSR crash
    return (
      <div
        style={{
          padding: "2rem",
          textAlign: "center",
          color: "red",
          fontSize: "1.2rem",
        }}
      >
        <h2>⚠️ Failed to load products</h2>
        <p>Please try again later.</p>
      </div>
    );
  }
}
