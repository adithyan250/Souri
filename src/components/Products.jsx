import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

const Products = () => {
    return (
        <section className="py-20 px-4 bg-secondary">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
            >
                <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Products</h2>
                <p className="text-gray-400 max-w-2xl mx-auto">World-class quality across diverse industries.</p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                {products.map((product, index) => (
                    <Link to={`/products/${product.id}`} key={product.id}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ y: -5 }}
                            className="group relative overflow-hidden rounded-xl aspect-square cursor-pointer"
                        >
                            <img src={product.img} alt={product.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-6 translate-y-2 group-hover:translate-y-0 transition-transform">
                                <span className="text-primary text-xs font-bold uppercase tracking-wider mb-1 opacity-0 group-hover:opacity-100 transition-opacity delay-100">{product.category}</span>
                                <h3 className="text-white text-lg font-bold">{product.title}</h3>
                            </div>
                        </motion.div>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default Products;
