import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import Footer from '../components/Footer';

const ProductsPage = () => {
    return (
        <div className="bg-dark min-h-screen text-white pt-24">
            {/* Header Section */}
            <section className="py-20 px-4 text-center">
                <div className="max-w-4xl mx-auto">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold mb-6"
                    >
                        Our Products
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-gray-300 font-light"
                    >
                        9+ Years of Experience in Marketing & Business Consulting.
                    </motion.p>
                </div>
            </section>

            {/* Products Grid */}
            <section className="py-10 px-4 pb-20">
                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product, index) => (
                        <Link to={`/products/${product.id}`} key={product.id}>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -10 }}
                                className="bg-secondary rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 group border border-gray-800"
                            >
                                <div className="h-64 overflow-hidden relative">
                                    <img
                                        src={product.img}
                                        alt={product.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                                </div>
                                <div className="p-6">
                                    <span className="text-primary text-xs font-bold uppercase tracking-wider block mb-2">{product.category}</span>
                                    <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{product.title}</h3>
                                    <p className="text-gray-400 line-clamp-3 text-sm leading-relaxed">
                                        {product.description}
                                    </p>
                                    <div className="mt-4 flex items-center text-primary text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity -translate-x-4 group-hover:translate-x-0 transform duration-300">
                                        View Details &rarr;
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default ProductsPage;
