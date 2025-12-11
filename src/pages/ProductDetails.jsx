import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { products } from '../data/products';
import Footer from '../components/Footer';

const ProductDetails = () => {
    const { id } = useParams();
    const product = products.find(p => p.id === id);

    if (!product) {
        return (
            <div className="min-h-screen bg-dark flex flex-col items-center justify-center text-white">
                <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
                <Link to="/" className="text-primary hover:underline">Go Home</Link>
            </div>
        );
    }

    return (
        <div className="bg-dark min-h-screen text-white pt-24">
            <div className="max-w-7xl mx-auto px-4 py-8">
                <Link to="/" className="inline-flex items-center text-gray-400 hover:text-primary mb-8 transition-colors">
                    <ArrowLeft className="mr-2" size={20} />
                    Back to Products
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Image Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="rounded-2xl overflow-hidden h-[400px] lg:h-[600px] shadow-2xl"
                    >
                        <img
                            src={product.img}
                            alt={product.title}
                            className="w-full h-full object-cover"
                        />
                    </motion.div>

                    {/* Details Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex flex-col justify-center"
                    >
                        <span className="text-primary font-bold tracking-widest uppercase mb-4">{product.category}</span>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">{product.title}</h1>
                        <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-8">
                            {product.description}
                        </p>

                        <div className="p-6 bg-secondary rounded-xl border border-gray-800">
                            <h3 className="text-lg font-bold mb-2">Interested in this product?</h3>
                            <p className="text-gray-400 mb-6">Contact our sales team for pricing and specifications.</p>
                            <button className="w-full py-4 bg-primary text-black font-bold rounded-lg hover:bg-white transition-colors">
                                Enquire Now
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="mt-20">
                <Footer />
            </div>
        </div>
    );
};

export default ProductDetails;
