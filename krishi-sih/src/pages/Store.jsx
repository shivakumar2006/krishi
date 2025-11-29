import React, { useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { toggleWishlist } from "../store/wishlistSlice";
import { FaStar, FaRegHeart, FaHeart, FaSearch } from "react-icons/fa";
import { crops, Vegetables, pulses } from "../assets/store";
import { motion } from "framer-motion";

// Merge & normalize products
const allProducts = [
  ...crops.map((item) => ({ ...item, mainCategory: "Crops" })),
  ...Vegetables.map((item) => ({ ...item, mainCategory: "Vegetables" })),
  ...pulses.map((item) => ({ ...item, mainCategory: "Pulses" })),
].map((item) => ({
  id: item._id,
  name: item.name,
  image: item.image,
  price: item.price,
  rating: 4,
  reviews: 100,
  mainCategory: item.mainCategory,
  subCategory: item.category,
}));

export default function Store() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.cartItems);
  const wishlist = useSelector((state) => state.wishlist.items);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("None");
  const [searchQuery, setSearchQuery] = useState("");

  // let filteredProducts =
  //   selectedCategory === "All"
  //     ? allProducts
  //     : allProducts.filter(
  //       (p) =>
  //         p.mainCategory === selectedCategory ||
  //         p.subCategory === selectedCategory
  //     );

  // if (searchQuery.trim() !== "") {
  //   filteredProducts = filteredProducts.filter((p) =>
  //     p.name.toLowerCase().includes(searchQuery.toLowerCase())
  //   );
  // }

  // if (sortBy === "low-high")
  //   filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  // else if (sortBy === "high-low")
  //   filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  // else if (sortBy === "a-z")
  //   filteredProducts = [...filteredProducts].sort((a, b) =>
  //     a.name.localeCompare(b.name)
  //   );
  // else if (sortBy === "z-a")
  //   filteredProducts = [...filteredProducts].sort((a, b) =>
  //     b.name.localeCompare(a.name)
  //   );

  const filteredProducts = useMemo(() => {
    let result =
      selectedCategory === "All"
        ? allProducts
        : allProducts.filter(
          (p) =>
            p.mainCategory === selectedCategory ||
            p.subCategory === selectedCategory
        );

    if (searchQuery.trim() !== "") {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (sortBy === "low-high") result.sort((a, b) => a.price - b.price);
    if (sortBy === "high-low") result.sort((a, b) => b.price - a.price);
    if (sortBy === "a-z") result.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === "z-a") result.sort((a, b) => b.name.localeCompare(a.name));

    return result;
  }, [selectedCategory, sortBy, searchQuery]);


  const handleAddToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);
    dispatch(
      addToCart({
        ...product,
        qty: exists ? exists.qty + 1 : 1,
      })
    );
  };

  const subCategories = [...new Set(allProducts.map((p) => p.subCategory))].filter(Boolean);

  return (
    <div className="bg-[#f9f2df] min-h-screen p-6">
      {/* Search */}
      <div className="flex items-center mb-6 max-w-md mx-auto bg-white rounded-xl shadow px-4 py-2">
        <FaSearch className="text-gray-400 mr-2" />
        <input
          type="text"
          placeholder="Search products..."
          className="w-full outline-none text-sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-between mb-6 gap-4">
        <select
          className="border px-4 py-2 rounded-xl shadow-sm"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="None">Sort by</option>
          <option value="low-high">Price: Low → High</option>
          <option value="high-low">Price: High → Low</option>
          <option value="a-z">Name: A → Z</option>
          <option value="z-a">Name: Z → A</option>
        </select>

        <select
          className="border px-4 py-2 rounded-xl shadow-sm"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option key="all" value="All">
            All
          </option>
          <option key="crops" value="Crops">
            Crops
          </option>
          <option key="vegetables" value="Vegetables">
            Vegetables
          </option>
          <option key="pulses" value="Pulses">
            Pulses
          </option>
          {subCategories.map((sub, index) => (
            <option key={`sub-${index}`} value={sub}>
              {sub}
            </option>
          ))}
        </select>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">No products found.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlist.find((w) => w.id === product.id);
            return (
              <motion.div
                key={product.id}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-3 cursor-pointer will-change-transform"
              >

                <div className="relative">
                  <img
                    src={product.image}
                    loading="lazy"
                    alt={product.name}
                    className="h-36 w-full object-cover rounded-xl"
                  />
                  <motion.div
                    onClick={() => dispatch(toggleWishlist(product))}
                    whileTap={{ scale: 1.2 }}
                    className="absolute top-2 right-2 text-lg cursor-pointer"
                  >
                    {isWishlisted ? (
                      <FaHeart className="text-red-500" />
                    ) : (
                      <FaRegHeart className="text-gray-400" />
                    )}
                  </motion.div>
                </div>

                <div className="mt-3">
                  <h3 className="text-sm font-semibold text-gray-800 truncate">
                    {product.name}
                  </h3>
                  <div className="flex items-center text-yellow-500 mt-1 text-sm">
                    {[...Array(product.rating)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    ₹{product.price}/- per kg
                  </p>
                  <p className="text-xs text-gray-400">{product.reviews}+ Ratings</p>
                </div>

                <div className="mt-3 space-y-2">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="w-full border border-gray-800 py-1.5 rounded-xl text-sm hover:bg-black hover:text-white transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
