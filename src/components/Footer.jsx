import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-black py-16 px-4 border-t border-gray-900">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
                <div>
                    <h3 className="text-2xl font-bold text-white mb-6">Souri Group</h3>
                    <p className="text-gray-500 mb-4">
                        Souri Group is a leading multidisciplinary conglomerate with over 9 years of experience in Marketing & Business Consulting, Industrial Trading, and Manufacturing. We deliver quality and value across borders.
                    </p>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-4">Navigate</h4>
                    <ul className="space-y-2 text-gray-500">
                        <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
                        <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                        <li><Link to="/services" className="hover:text-primary transition-colors">Services</Link></li>
                        <li><Link to="/products" className="hover:text-primary transition-colors">Products</Link></li>
                        <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-4">Products</h4>
                    <ul className="space-y-2 text-gray-500">
                        <li><Link to="/products/industrial-leds" className="hover:text-primary transition-colors">Industrial LEDs</Link></li>
                        <li><Link to="/products/reign-faucets" className="hover:text-primary transition-colors">Reign Faucets</Link></li>
                        <li><Link to="/products/security-systems" className="hover:text-primary transition-colors">Security Systems</Link></li>
                        <li><Link to="/products/water-purifier" className="hover:text-primary transition-colors">Water Purifier</Link></li>
                        <li><Link to="/products/industrial-machines" className="hover:text-primary transition-colors">Industrial Machines</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-4">Contact</h4>
                    <p className="text-gray-500 mb-2">India & UAE</p>
                    <p className="text-gray-500">info@sourigroup.com</p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-900 text-center text-gray-600">
                &copy; 2024 Souri Group. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
