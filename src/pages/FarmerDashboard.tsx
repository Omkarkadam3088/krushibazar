
import { useState, type FormEvent, type ChangeEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";

interface Product {
  id: number;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  price: number;
  image: string;
  status: "Available";
}

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Fresh Wheat",
    category: "Grains",
    quantity: 120,
    unit: "Quintal",
    price: 2400,
    image: "🌾",
    status: "Available",
  },
  {
    id: 2,
    name: "Red Onion",
    category: "Vegetables",
    quantity: 80,
    unit: "Quintal",
    price: 1800,
    image: "🧅",
    status: "Available",
  },
  {
    id: 3,
    name: "Fresh Tomato",
    category: "Vegetables",
    quantity: 50,
    unit: "Quintal",
    price: 1200,
    image: "🍅",
    status: "Available",
  },
];

const menuItems = [
  "Overview",
  "My Products",
  "Market Prices",
  "Orders",
  "Buyer Enquiries",
  "My Profile",
];

const emptyForm = {
  name: "",
  category: "Vegetables",
  quantity: "",
  unit: "Quintal",
  price: "",
  image: "",
};

export default function FarmerDashboard() {
  const navigate = useNavigate();

  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [activeMenu, setActiveMenu] = useState("Overview");
  const [showForm, setShowForm] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [imageError, setImageError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [formData, setFormData] = useState(emptyForm);

  const totalQuantity = products.reduce(
    (total, product) => total + product.quantity,
    0
  );

  const showMessage = (message: string) => {
    setSuccessMessage(message);
    window.setTimeout(() => setSuccessMessage(""), 3500);
  };

  // Sidebar navigation
  const handleMenuClick = (item: string) => {
    setMobileMenu(false);

    if (item === "Market Prices") {
      navigate("/market-prices");
      return;
    }

    if (item === "Orders") {
      navigate("/orders");
      return;
    }

    if (item === "Buyer Enquiries") {
      navigate("/buyer-enquiries");
      return;
    }

    if (item === "My Profile") {
      navigate("/farmer-profile");
      return;
    }

    setActiveMenu(item);
  };

  // Upload product image
  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setImageError("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setImageError("Image size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    setImageError("");

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        setFormData((previous) => ({
          ...previous,
          image: reader.result as string,
        }));
      }
    };

    reader.onerror = () => {
      setImageError("Unable to read image. Please try again.");
    };

    reader.readAsDataURL(file);
  };

  // Open form for adding a product
  const openAddForm = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setImageError("");
    setShowForm(true);
  };

  // Open form with existing product details
  const openEditForm = (product: Product) => {
    setEditingId(product.id);

    setFormData({
      name: product.name,
      category: product.category,
      quantity: String(product.quantity),
      unit: product.unit,
      price: String(product.price),
      image: product.image,
    });

    setImageError("");
    setShowForm(true);
  };

  // Add or update product
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const productData: Product = {
      id: editingId ?? Date.now(),
      name: formData.name.trim(),
      category: formData.category,
      quantity: Number(formData.quantity),
      unit: formData.unit,
      price: Number(formData.price),
      image: formData.image || "🌱",
      status: "Available",
    };

    if (editingId !== null) {
      setProducts((previous) =>
        previous.map((product) =>
          product.id === editingId ? productData : product
        )
      );

      showMessage("Product updated successfully!");
    } else {
      setProducts((previous) => [productData, ...previous]);
      showMessage("Product added successfully!");
    }

    setFormData(emptyForm);
    setEditingId(null);
    setImageError("");
    setShowForm(false);
  };

  // Delete product
  const handleDelete = () => {
    if (deleteId === null) return;

    setProducts((previous) =>
      previous.filter((product) => product.id !== deleteId)
    );

    setDeleteId(null);
    showMessage("Product deleted successfully!");
  };

  const stats = [
    {
      title: "Total Products",
      value: products.length.toString(),
      icon: "📦",
      color: "bg-green-100",
    },
    {
      title: "Total Quantity",
      value: `${totalQuantity}`,
      icon: "🌾",
      color: "bg-yellow-100",
    },
    {
      title: "Orders Received",
      value: "28",
      icon: "🛒",
      color: "bg-blue-100",
    },
    {
      title: "Total Sales",
      value: "₹48,500",
      icon: "💰",
      color: "bg-purple-100",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f8f5] text-gray-800">
      {/* Mobile overlay */}
      {mobileMenu && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileMenu(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-green-100 bg-white p-6 transition-transform duration-300 lg:translate-x-0 ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-10 flex items-center justify-between">
          <BrandLogo />

          <button
            className="text-xl lg:hidden"
            onClick={() => setMobileMenu(false)}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-400">
          Farmer Workspace
        </p>

        <nav className="space-y-2">
          {menuItems.map((item, index) => (
            <button
              key={item}
              onClick={() => handleMenuClick(item)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                activeMenu === item
                  ? "bg-green-800 text-white shadow-lg shadow-green-900/10"
                  : "text-gray-600 hover:bg-green-50 hover:text-green-900"
              }`}
            >
              <span>{["🏠", "📦", "📊", "🛒", "💬", "👤"][index]}</span>
              {item}
            </button>
          ))}
        </nav>

        <div className="mt-auto rounded-2xl bg-green-50 p-4">
          <p className="font-bold text-green-900">Need assistance?</p>
          <p className="mt-1 text-xs leading-5 text-gray-600">
            Our support team is here to help you.
          </p>
          <button className="mt-3 text-sm font-bold text-green-800">
            Contact Support →
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-h-screen lg:ml-72">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-green-100 bg-white/90 px-5 backdrop-blur-md md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(true)}
              className="rounded-lg p-2 text-xl hover:bg-green-50 lg:hidden"
              aria-label="Open menu"
            >
              ☰
            </button>

            <div>
              <h1 className="font-bold text-green-950">
                Farmer Dashboard
              </h1>
              <p className="text-xs text-gray-500">
                Manage your agricultural business
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              className="relative rounded-full bg-green-50 p-3"
              aria-label="Notifications"
            >
              🔔
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="hidden items-center gap-3 sm:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-800 font-bold text-white">
                F
              </div>

              <div>
                <p className="text-sm font-bold">Farmer Account</p>
                <p className="text-xs text-gray-500">Seller</p>
              </div>
            </div>

            <Link
              to="/"
              className="hidden text-sm font-semibold text-gray-500 hover:text-green-800 md:block"
            >
              Home
            </Link>
          </div>
        </header>

        <div className="p-5 md:p-8">
          {/* Welcome banner */}
          <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-green-950 via-green-800 to-green-700 p-7 text-white md:p-10">
            <div className="relative z-10 max-w-2xl">
              <p className="mb-2 text-sm font-medium text-green-200">
                WELCOME TO KRUSHIBAZAR
              </p>

              <h2 className="text-2xl font-extrabold md:text-4xl">
                Grow Your Business,
                <br />
                Reach More Buyers.
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-green-100">
                Manage your products and connect directly with buyers through
                your digital marketplace.
              </p>

              <button
                onClick={openAddForm}
                className="mt-6 rounded-xl bg-yellow-400 px-6 py-3 text-sm font-bold text-green-950 transition hover:bg-yellow-300"
              >
                + Add New Product
              </button>
            </div>

            <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full border-[35px] border-white/10" />
            <div className="absolute -bottom-24 right-32 h-56 w-56 rounded-full bg-yellow-400/10 blur-2xl" />
          </section>

          {/* Success message */}
          <AnimatePresence>
            {successMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 font-semibold text-green-800"
              >
                ✓ {successMessage}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Statistics */}
          <section className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-500">
                    {stat.title}
                  </p>
                  <span className={`rounded-xl p-3 text-xl ${stat.color}`}>
                    {stat.icon}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-extrabold text-green-950">
                  {stat.value}
                </h3>
              </motion.div>
            ))}
          </section>

          {/* Product section */}
          <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-7">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-extrabold text-green-950">
                  {activeMenu === "Overview" ? "My Products" : activeMenu}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  View and manage your listed agricultural products.
                </p>
              </div>

              <button
                onClick={openAddForm}
                className="rounded-xl bg-green-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-900"
              >
                + Add Product
              </button>
            </div>

            {activeMenu === "Overview" || activeMenu === "My Products" ? (
              <>
                {products.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-green-200 py-12 text-center">
                    <p className="text-4xl">🌱</p>
                    <h3 className="mt-3 font-bold text-green-950">
                      No products listed yet
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Add your first product to get started.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left">
                      <thead>
                        <tr className="border-b border-gray-100 text-xs uppercase tracking-wider text-gray-400">
                          <th className="px-4 py-4">Product</th>
                          <th className="px-4 py-4">Category</th>
                          <th className="px-4 py-4">Quantity</th>
                          <th className="px-4 py-4">Price</th>
                          <th className="px-4 py-4">Status</th>
                          <th className="px-4 py-4">Actions</th>
                        </tr>
                      </thead>

                      <tbody>
                        {products.map((product) => (
                          <tr
                            key={product.id}
                            className="border-b border-gray-50 transition hover:bg-green-50/50"
                          >
                            <td className="px-4 py-5">
                              <div className="flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-green-50 text-2xl">
                                  {product.image.startsWith("data:image/") ? (
                                    <img
                                      src={product.image}
                                      alt={product.name}
                                      className="h-full w-full object-cover"
                                    />
                                  ) : (
                                    product.image
                                  )}
                                </div>

                                <span className="font-bold text-gray-800">
                                  {product.name}
                                </span>
                              </div>
                            </td>

                            <td className="px-4 py-5 text-sm text-gray-600">
                              {product.category}
                            </td>

                            <td className="px-4 py-5 text-sm text-gray-600">
                              {product.quantity} {product.unit}
                            </td>

                            <td className="px-4 py-5 text-sm font-bold text-green-900">
                              ₹{product.price.toLocaleString("en-IN")}
                            </td>

                            <td className="px-4 py-5">
                              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                                {product.status}
                              </span>
                            </td>

                            <td className="px-4 py-5">
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => openEditForm(product)}
                                  className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-100"
                                >
                                  ✏️ Edit
                                </button>

                                <button
                                  onClick={() => setDeleteId(product.id)}
                                  className="rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-100"
                                >
                                  🗑 Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </>
            ) : (
              <div className="rounded-xl border border-dashed border-green-200 py-14 text-center">
                <p className="text-4xl">🚧</p>
                <h3 className="mt-3 font-bold text-green-950">
                  {activeMenu} is coming soon
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  We are preparing this section for the next update.
                </p>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Add/Edit Product Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setShowForm(false);
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="my-auto w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl md:p-8"
            >
              <div className="mb-6 flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-green-700">
                    Farmer Marketplace
                  </p>

                  <h2 className="mt-2 text-2xl font-extrabold text-green-950">
                    {editingId !== null ? "Edit Product" : "Add New Product"}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Enter your agricultural product details.
                  </p>
                </div>

                <button
                  onClick={() => setShowForm(false)}
                  className="rounded-full bg-gray-100 px-3 py-2 text-gray-600 hover:bg-gray-200"
                  aria-label="Close form"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Product Name *
                  </label>

                  <input
                    required
                    minLength={2}
                    maxLength={60}
                    value={formData.name}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        name: event.target.value,
                      })
                    }
                    placeholder="e.g. Fresh Red Onion"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Product Category *
                  </label>

                  <select
                    value={formData.category}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        category: event.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
                  >
                    <option>Vegetables</option>
                    <option>Fruits</option>
                    <option>Grains</option>
                    <option>Pulses</option>
                    <option>Spices</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Quantity *
                    </label>

                    <input
                      required
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={formData.quantity}
                      onChange={(event) =>
                        setFormData({
                          ...formData,
                          quantity: event.target.value,
                        })
                      }
                      placeholder="e.g. 50"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Unit *
                    </label>

                    <select
                      value={formData.unit}
                      onChange={(event) =>
                        setFormData({
                          ...formData,
                          unit: event.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-green-700"
                    >
                      <option>Kg</option>
                      <option>Quintal</option>
                      <option>Tonne</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Price per unit (₹) *
                  </label>

                  <input
                    required
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={formData.price}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        price: event.target.value,
                      })
                    }
                    placeholder="e.g. 2000"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Product Image
                  </label>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="w-full rounded-xl border border-gray-200 p-3 text-sm"
                  />

                  {imageError && (
                    <p className="mt-2 text-sm text-red-600">
                      {imageError}
                    </p>
                  )}

                  {formData.image && (
                    <div className="mt-4">
                      {formData.image.startsWith("data:image/") ? (
                        <img
                          src={formData.image}
                          alt="Product preview"
                          className="h-36 w-36 rounded-xl border border-green-100 object-cover"
                        />
                      ) : (
                        <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-green-50 text-4xl">
                          {formData.image}
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          setFormData((previous) => ({
                            ...previous,
                            image: "",
                          }));
                          setImageError("");
                        }}
                        className="mt-2 block text-sm font-semibold text-red-600"
                      >
                        Remove Image
                      </button>
                    </div>
                  )}

                  <p className="mt-2 text-xs text-gray-400">
                    Maximum image size: 5 MB.
                  </p>
                </div>

                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-600 transition hover:bg-gray-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-green-800 px-5 py-3 font-bold text-white transition hover:bg-green-900"
                  >
                    {editingId !== null ? "Save Changes" : "Add Product"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete confirmation modal */}
      <AnimatePresence>
        {deleteId !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setDeleteId(null);
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="w-full max-w-md rounded-3xl bg-white p-7 text-center shadow-2xl"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-3xl">
                🗑️
              </div>

              <h2 className="mt-5 text-xl font-extrabold text-gray-900">
                Delete this product?
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Are you sure you want to remove this product from your
                dashboard? This action cannot be undone in this demo.
              </p>

              <div className="mt-7 flex gap-3">
                <button
                  onClick={() => setDeleteId(null)}
                  className="flex-1 rounded-xl border border-gray-200 px-4 py-3 font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  onClick={handleDelete}
                  className="flex-1 rounded-xl bg-red-600 px-4 py-3 font-bold text-white transition hover:bg-red-700"
                >
                  Yes, Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
