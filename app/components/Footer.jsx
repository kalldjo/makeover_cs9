export default function Footer() {
    return (
        <footer className="bg-black text-white mt-20">
        
        <div className="h-2 bg-pink-500"></div>

        <div className="px-16 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
            
            <div>
            <h2 className="font-bold text-lg mb-4">About Make Over</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
                Make Over Cosmetics is a professional cosmetics with complete 
                range of colors, textures, and functions for each product categories.
            </p>
            </div>

            <div>
            <h2 className="font-bold text-lg mb-4">Help</h2>
            <ul className="space-y-2 text-gray-400 text-sm">
                <li>My Orders</li>
                <li>Return Exchange</li>
                <li>Payment</li>
                <li>Delivery</li>
                <li>Return Products</li>
            </ul>
            </div>


            <div>
            <h2 className="font-bold text-lg mb-4">Quick Links</h2>
            <ul className="space-y-2 text-gray-400 text-sm">
                <li>About</li>
                <li>Beauty Highlights</li>
                <li>Contact Us</li>
                <li>Store Locations</li>
            </ul>
            </div>

            <div>
            <h2 className="font-bold text-lg mb-4">Follow Us</h2>
            <div className="flex space-x-4 text-xl">
                <span className="bg-white text-black p-2 rounded-full"></span>
                <span className="bg-white text-black p-2 rounded-full"></span>
                <span className="bg-white text-black p-2 rounded-full"></span>
                <span className="bg-white text-black p-2 rounded-full"></span>
                <span className="bg-white text-black p-2 rounded-full"></span>
            </div>
            </div>

        </div>

        <div className="px-16 pb-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            
            <p>© 2026 Make Over. All rights reserved.</p>

            <div className="flex space-x-6 mt-4 md:mt-0">
            <span>Privacy Policy</span>
            <span>Terms & Conditions</span>
            </div>

        </div>

        <div className="fixed bottom-6 right-6">
            <button className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full shadow-lg">
            Consult to us!
            </button>
        </div>

        </footer>
    );
}