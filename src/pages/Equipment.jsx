import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, Star } from "lucide-react";
import Navbar from "../components/layout/TopNav";
import Footer from "../components/layout/Footer";
import { PRODUCTS, CATEGORIES } from "../data/data";
import styles from "./Equipment.module.css";

const Equipment = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // 1. Filter logic
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // 2. Group products by category for the "Under Every Type" view
  const groupedProducts = {};
  if (activeCategory === "All" && !searchTerm) {
    CATEGORIES.forEach((cat) => {
      groupedProducts[cat.name] = PRODUCTS.filter((p) => p.category === cat.name);
    });
  } else {
    // If filtering, just show one list
    groupedProducts["Results"] = filteredProducts;
  }

  return (
    <div className={styles.wrapper}>
      <Navbar />

      {/* SEARCH & FILTER BAR */}
      <div className={styles.topBar}>
        <div className={`container ${styles.barContainer}`}>
          <div className={styles.searchBox}>
            <Search className={styles.searchIcon} size={20} />
            <input type="text" placeholder="Search speakers, mics, cables..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>

          <div className={styles.categoryPills}>
            <button className={`${styles.pill} ${activeCategory === "All" ? styles.active : ""}`} onClick={() => setActiveCategory("All")}>
              All Gear
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                className={`${styles.pill} ${activeCategory === cat.name ? styles.active : ""}`}
                onClick={() => setActiveCategory(cat.name)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* PRODUCT LISTINGS */}
      <div className={`container ${styles.mainContent}`}>
        {Object.entries(groupedProducts).map(
          ([category, items]) =>
            items.length > 0 && (
              <section key={category} className={styles.categorySection}>
                <h2 className={styles.categoryTitle}>{category}</h2>

                <div className={styles.grid}>
                  {items.map((product) => (
                    <Link to={`/product/${product.id}`} key={product.id} className={styles.cardLink}>
                      <motion.div className={styles.card} whileHover={{ y: -4 }}>
                        <div className={styles.imageWrapper}>
                          <img src={product.image} alt={product.name} />
                          {product.tag && <span className={styles.tag}>{product.tag}</span>}
                        </div>

                        <div className={styles.cardDetails}>
                          <div className={styles.rating}>
                            <Star size={12} fill="#fbbf24" stroke="none" />
                            <span>{product.rating}</span> <span className={styles.reviews}>({product.reviews})</span>
                          </div>
                          <h3>{product.name}</h3>
                          <div className={styles.bottom}>
                            <div className={styles.price}>
                              ${product.price} <span className={styles.day}>/day</span>
                            </div>
                            <button className={styles.viewBtn}>View</button>
                          </div>
                        </div>
                      </motion.div>
                    </Link>
                  ))}
                </div>
              </section>
            )
        )}

        {filteredProducts.length === 0 && (
          <div className={styles.noResults}>
            <h3>No gear found</h3>
            <p>Try searching for something else.</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Equipment;
