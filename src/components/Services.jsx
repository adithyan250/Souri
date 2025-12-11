import { motion } from 'framer-motion';
import { BarChart, Target, Compass, TrendingUp } from 'lucide-react';

const services = [
    {
        title: "Consumer Marketing Analytics",
        description: "Translate insights from data into actions for your consumer-facing marketing organization.",
        icon: BarChart
    },
    {
        title: "Marketing Strategy Development",
        description: "Laser-focused strategy to reach potential clients, bring in qualified leads and score valuable conversions.",
        icon: Target
    },
    {
        title: "Strategic Positioning",
        description: "Most relevant, differentiated and credible expression of the core offering.",
        icon: Compass
    },
    {
        title: "Grow your Business",
        description: "Innovation strategy, value proposition and innovation process development through market launch.",
        icon: TrendingUp
    }
];

const Services = () => {
    return (
        <section className="py-20 px-4 bg-dark">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Services</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">Comprehensive solutions to accelerate your growth.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-secondary p-8 rounded-xl border border-gray-800 hover:border-primary/50 transition-colors group"
                        >
                            <div className="mb-6 bg-dark w-16 h-16 rounded-full flex items-center justify-center group-hover:bg-primary transition-colors">
                                <service.icon className="w-8 h-8 text-primary group-hover:text-black transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
