
import { Link } from "react-router-dom";

interface ComingSoonProps {
  title: string;
  description: string;
}

export default function ComingSoon({
  title,
  description,
}: ComingSoonProps) {
  return (
    <div className="min-h-screen bg-[#f5faf6] flex items-center justify-center p-6">
      <div className="max-w-lg w-full text-center bg-white rounded-3xl p-10 shadow-xl border border-green-100">
        <div className="text-5xl mb-5">🌱</div>

        <h1 className="text-3xl font-bold text-green-950 mb-3">
          {title}
        </h1>

        <p className="text-gray-600 mb-8">
          {description}
        </p>

        <Link
          to="/"
          className="inline-block bg-green-800 text-white px-7 py-3 rounded-xl hover:bg-green-900 transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
