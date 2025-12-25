// src/components/cards/ProductCard.jsx
import React from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import styles from "./ProductCard.module.css";

const ProductCard = ({ product }) => {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={product.image} alt={product.name} />
        {product.tag && <span className={styles.tag}>{product.tag}</span>}
      </div>

      <div className={styles.content}>
        <div className={styles.info}>
          <h3>{product.name}</h3>
          <p className={styles.price}>
            ${product.price}
            <span className={styles.period}>/day</span>
          </p>
        </div>

        <motion.button className={styles.addBtn} whileTap={{ scale: 0.9 }} aria-label="Add to rental">
          <Plus size={20} />
        </motion.button>
      </div>
    </div>
  );
};

export default ProductCard;
