import React from "react";
import { motion } from "framer-motion";

const ProductDescription = ({ containerClassName = "", packageData }) => {
  const description = packageData?.package?.packageDescription;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`my-8 w-full rounded-2xl bg-gradient-to-br from-orange-50 via-white to-orange-50 p-6 md:p-8 shadow-lg ring-1 ring-orange-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 ${containerClassName}`}
    >
      {/* Heading */}
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-extrabold bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent tracking-wide">
          Package Description
        </h2>
        <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500"></div>
      </div>

      {/* Content */}
      {description ? (
        <div
          className="prose prose-sm md:prose-lg max-w-none leading-relaxed text-gray-700 prose-headings:text-orange-600 prose-headings:font-semibold prose-strong:text-orange-500"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      ) : (
        <div className="text-center text-gray-400 italic">
          No description is available.
        </div>
      )}
    </motion.div>
  );
};

export default ProductDescription;
