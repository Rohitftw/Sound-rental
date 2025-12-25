import React from "react";
import { motion } from "framer-motion";
import { Search, CheckCircle2 } from "lucide-react";

// CORRECT IMPORTS
import Navbar from "../components/layout/TopNav"; // Renamed file
import Footer from "../components/layout/Footer";
import CategoryCard from "../components/cards/CategoryCard"; // Now in the right place
import ProductCard from "../components/cards/ProductCard"; // Now in the right place
import { CATEGORIES, PRODUCTS, FEATURES } from "../data/data";
import styles from "./Home.module.css";

// ... rest of the file ...

const Home = () => {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            Turn up the volume <br />
            <span className={styles.highlight}>on your next event.</span>
          </motion.h1>

          <motion.div
            className={styles.searchBar}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <Search className={styles.searchIcon} />
            <input type="text" placeholder="Search for speakers, mics, subwoofers..." />
            <button>Find Gear</button>
          </motion.div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container">
        <div className={styles.sectionHeader}>
          <h2>Browse by Category</h2>
          <a href="#">View All</a>
        </div>
        <div className={styles.categoryGrid}>
          {CATEGORIES.map((cat) => (
            <CategoryCard key={cat.id} {...cat} />
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="container">
        <div className={styles.sectionHeader}>
          <h2>Trending Equipment</h2>
        </div>
        <div className={styles.productGrid}>
          {PRODUCTS.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className={styles.features}>
        <div className={`container ${styles.featureGrid}`}>
          {FEATURES.map((feat, index) => (
            <div key={index} className={styles.featureItem}>
              <CheckCircle2 className={styles.checkIcon} />
              <div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;
