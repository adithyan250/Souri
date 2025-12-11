import { motion } from 'framer-motion';

const About = () => {
    return (
        <section className="py-20 px-4 bg-secondary">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="md:w-1/2"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">About Souri Group</h2>
                    <p className="text-gray-300 text-lg mb-4">
                        Souri is an independent Marketing Consulting Firm based in India and UAE. We help clients grow faster than the market.
                    </p>
                    <p className="text-gray-400">
                        With over 9 years of experience, we specialize in bridging the gap between businesses and their potential. From strategic positioning to detailed consumer analytics, we are your partners in growth.
                    </p>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="md:w-1/2"
                >
                    <div className="h-64 md:h-96 w-full bg-gray-800 rounded-lg overflow-hidden relative">
                        <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" alt="Meeting" className="w-full h-full object-cover" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
