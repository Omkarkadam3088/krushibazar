
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import BrandLogo from "../components/BrandLogo";

type Crop = {
  id: number;
  name: string;
  category: string;
  mandi: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  change: number;
  unit: string;
};

const cropData: Crop[] = [
  { id: 1, name: "Onion", category: "Vegetables", mandi: "Lasalgaon", minPrice: 1200, maxPrice: 2400, modalPrice: 1800, change: 8.5, unit: "Quintal" },
  { id: 2, name: "Wheat", category: "Grains", mandi: "Nashik", minPrice: 2200, maxPrice: 2850, modalPrice: 2500, change: 3.2, unit: "Quintal" },
  { id: 3, name: "Tomato", category: "Vegetables", mandi: "Pune", minPrice: 1000, maxPrice: 3200, modalPrice: 2100, change: -4.5, unit: "Quintal" },
  { id: 4, name: "Soybean", category: "Pulses", mandi: "Aurangabad", minPrice: 3900, maxPrice: 4700, modalPrice: 4300, change: 2.8, unit: "Quintal" },
  { id: 5, name: "Cotton", category: "Cash Crops", mandi: "Jalgaon", minPrice: 6500, maxPrice: 7200, modalPrice: 6900, change: 5.1, unit: "Quintal" },
  { id: 6, name: "Potato", category: "Vegetables", mandi: "Pune", minPrice: 900, maxPrice: 1800, modalPrice: 1350, change: -2.1, unit: "Quintal" },
  { id: 7, name: "Maize", category: "Grains", mandi: "Nashik", minPrice: 1800, maxPrice: 2400, modalPrice: 2100, change: 1.7, unit: "Quintal" },
  { id: 8, name: "Green Chilli", category: "Vegetables", mandi: "Aurangabad", minPrice: 2500, maxPrice: 4500, modalPrice: 3500, change: 6.4, unit: "Quintal" },
];

const mandis = ["All Mandis", "Lasalgaon", "Nashik", "Pune", "Aurangabad", "Jalgaon"];

const trendValues = [35, 48, 42, 60, 53, 68, 58, 76, 69, 88, 79, 96];

export default function MarketPrices() {
  const [search, setSearch] = useState("");
  const [selectedMandi, setSelectedMandi] = useState("All Mandis");
  const [selectedCrop, setSelectedCrop] = useState("Onion");

  const filteredCrops = useMemo(() => {
    return cropData.filter((crop) => {
      const matchesSearch = crop.name.toLowerCase().includes(search.toLowerCase());
      const matchesMandi =
        selectedMandi === "All Mandis" || crop.mandi === selectedMandi;

      return matchesSearch && matchesMandi;
    });
  }, [search, selectedMandi]);

  const activeCrop = cropData.find((crop) => crop.name === selectedCrop) ?? cropData[0];

  const formatPrice = (price: number) =>
    `₹${price.toLocaleString("en-IN")}`;

  return (
    <div className="min-h-screen bg-[#f7f9f6] text-[#183b2a]">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-green-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <BrandLogo />

          <div className="hidden items-center gap-8 md:flex">
            <Link to="/" className="text-sm font-medium text-gray-600 hover:text-green-800">
              Home
            </Link>
            <Link to="/farmer" className="text-sm font-medium text-gray-600 hover:text-green-800">
              Farmer Dashboard
            </Link>
            <span className="text-sm font-semibold text-green-800">
              Market Prices
            </span>
          </div>

          <Link
            to="/farmer"
            className="rounded-xl bg-green-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-900"
          >
            Dashboard
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
        {/* Heading */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-[#123d2b] via-[#17613d] to-[#28784a] p-7 text-white shadow-xl md:p-10"
        >
          <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-32 right-48 h-72 w-72 rounded-full bg-yellow-400/10 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <span className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-green-100">
              MARKET INTELLIGENCE
            </span>

            <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
              Know Your Market.
              <span className="block text-yellow-300">Grow Your Profit.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-green-100 md:text-base">
              Explore agricultural prices, compare different mandis, and make
              informed decisions before selling your harvest.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#price-table"
                className="rounded-xl bg-yellow-400 px-5 py-3 text-sm font-bold text-green-950 transition hover:bg-yellow-300"
              >
                Explore Prices
              </a>
              <span className="rounded-xl border border-white/25 px-5 py-3 text-sm text-white">
                Demo market data
              </span>
            </div>
          </div>
        </motion.section>

        {/* Demo notice */}
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <span className="text-lg">ⓘ</span>
          <p>
            <strong>Demo data:</strong> These prices are sample figures for
            frontend testing, not verified live mandi prices.
          </p>
        </div>

        {/* Stats */}
        <section className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Crops Tracked", value: "08", icon: "🌾", note: "Demo catalogue" },
            { label: "Mandis Covered", value: "05", icon: "🏪", note: "Maharashtra locations" },
            { label: "Highest Sample Price", value: "₹7,200", icon: "📈", note: "Per quintal" },
            { label: "Market Categories", value: "04", icon: "🌱", note: "Crop categories" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-500">{stat.label}</span>
                <span className="text-2xl">{stat.icon}</span>
              </div>
              <p className="mt-3 text-2xl font-bold text-green-900">{stat.value}</p>
              <p className="mt-1 text-xs text-gray-400">{stat.note}</p>
            </motion.div>
          ))}
        </section>

        {/* Filters */}
        <section id="price-table" className="mb-6 rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-green-950">Find Market Prices</h2>
            <p className="mt-1 text-sm text-gray-500">
              Search for a crop or select a mandi to filter the results.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Search Crop
              </label>
              <div className="flex items-center rounded-xl border border-gray-200 px-4 transition focus-within:border-green-600">
                <span className="mr-3 text-gray-400">⌕</span>
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search onion, wheat, tomato..."
                  className="w-full bg-transparent py-3 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Select Mandi
              </label>
              <select
                value={selectedMandi}
                onChange={(event) => setSelectedMandi(event.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-green-600"
              >
                {mandis.map((mandi) => (
                  <option key={mandi} value={mandi}>{mandi}</option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Price Table */}
        <section className="mb-8 overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5">
            <div>
              <h2 className="text-xl font-bold text-green-950">Today's Market Prices</h2>
              <p className="mt-1 text-sm text-gray-500">Sample price comparison per quintal</p>
            </div>
            <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-800">
              {filteredCrops.length} crops found
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="bg-[#f4f8f3] text-xs uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="px-6 py-4">Crop</th>
                  <th className="px-6 py-4">Mandi</th>
                  <th className="px-6 py-4">Minimum</th>
                  <th className="px-6 py-4">Maximum</th>
                  <th className="px-6 py-4">Modal Price</th>
                  <th className="px-6 py-4">Change</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredCrops.map((crop) => (
                  <tr key={crop.id} className="transition hover:bg-green-50/60">
                    <td className="px-6 py-5">
                      <p className="font-bold text-green-950">{crop.name}</p>
                      <p className="mt-1 text-xs text-gray-400">{crop.category}</p>
                    </td>
                    <td className="px-6 py-5 text-sm text-gray-600">{crop.mandi}</td>
                    <td className="px-6 py-5 text-sm font-medium text-gray-700">{formatPrice(crop.minPrice)}</td>
                    <td className="px-6 py-5 text-sm font-medium text-gray-700">{formatPrice(crop.maxPrice)}</td>
                    <td className="px-6 py-5 text-sm font-bold text-green-800">{formatPrice(crop.modalPrice)}</td>
                    <td className="px-6 py-5">
                      <span className={`rounded-lg px-2.5 py-1.5 text-xs font-bold ${crop.change >= 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-700"}`}>
                        {crop.change >= 0 ? "↑" : "↓"} {Math.abs(crop.change)}%
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <button
                        onClick={() => setSelectedCrop(crop.name)}
                        className="rounded-lg border border-green-200 px-3 py-2 text-xs font-semibold text-green-800 transition hover:bg-green-800 hover:text-white"
                      >
                        View Trend
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredCrops.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-sm text-gray-500">
                      No crops found. Try another search or mandi.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Price Trend */}
        <section className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-green-950">Price Trend Analysis</h2>
                <p className="mt-1 text-sm text-gray-500">Illustrative 12-period trend</p>
              </div>
              <select
                value={selectedCrop}
                onChange={(event) => setSelectedCrop(event.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-green-600"
              >
                {cropData.map((crop) => (
                  <option key={crop.id} value={crop.name}>{crop.name}</option>
                ))}
              </select>
            </div>

            <div className="mt-8 flex h-52 items-end gap-2 border-b border-l border-gray-200 px-2 pb-0">
              {trendValues.map((value, index) => (
                <motion.div
                  key={`${selectedCrop}-${index}`}
                  initial={{ height: 0 }}
                  animate={{ height: `${value}%` }}
                  transition={{ duration: 0.5, delay: index * 0.035 }}
                  title={`Sample trend ${index + 1}: ${value}`}
                  className="group relative flex-1 rounded-t-md bg-gradient-to-t from-green-800 to-green-400 transition hover:from-yellow-600 hover:to-yellow-300"
                />
              ))}
            </div>

            <div className="mt-3 flex justify-between text-xs text-gray-400">
              <span>Period 1</span>
              <span>Period 6</span>
              <span>Period 12</span>
            </div>
            <p className="mt-4 text-xs text-gray-400">
              Illustrative chart only. Historical market data will be connected later.
            </p>
          </div>

          {/* Selected Crop Details */}
          <div className="rounded-2xl bg-gradient-to-br from-[#123d2b] to-[#23734a] p-6 text-white shadow-lg">
            <span className="text-xs font-semibold uppercase tracking-widest text-green-200">
              Selected Crop
            </span>

            <h3 className="mt-3 text-3xl font-bold">{activeCrop.name}</h3>
            <p className="mt-1 text-sm text-green-200">{activeCrop.mandi} Mandi · Sample data</p>

            <div className="my-7 border-t border-white/15" />

            <p className="text-sm text-green-200">Modal Price</p>
            <p className="mt-1 text-4xl font-bold text-yellow-300">
              {formatPrice(activeCrop.modalPrice)}
            </p>
            <p className="mt-1 text-xs text-green-200">Per {activeCrop.unit}</p>

            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-xs text-green-200">Minimum</p>
                <p className="mt-2 text-lg font-bold">{formatPrice(activeCrop.minPrice)}</p>
              </div>
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-xs text-green-200">Maximum</p>
                <p className="mt-2 text-lg font-bold">{formatPrice(activeCrop.maxPrice)}</p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-xl bg-white/10 p-4">
              <span className="text-sm text-green-100">Price Change</span>
              <span className={`font-bold ${activeCrop.change >= 0 ? "text-green-300" : "text-red-200"}`}>
                {activeCrop.change >= 0 ? "+" : ""}{activeCrop.change}%
              </span>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 border-t border-green-100 py-6 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} KrushiBazar. Empowering Farmers Through Technology.
        </footer>
      </main>
    </div>
  );
}
