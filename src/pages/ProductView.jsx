import { Link, useParams } from "react-router-dom";

export default function ProductView() {
  const { id } = useParams();
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Link to="/" className="text-sm font-semibold text-lora-blue hover:text-lora-red dark:text-lora-aqua">
        ← Back to home
      </Link>
      <h1 className="mt-6 text-3xl font-extrabold">Product ID: {id}</h1>
    </main>
  );
}
