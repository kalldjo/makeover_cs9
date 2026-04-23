import Image from "next/image";

export default function Navbar() {
    return (
        <nav className="bg-black text-white px-10 py-4 flex items-center justify-between relative">
        
        {/* Logo kiri */}
        <div className="flex items-center">
            <Image
            src="/logo.jpg"
            alt="Make Over Logo"
            width={120}
            height={40}
            className="object-contain"
            />
        </div>

        <div className="hidden md:flex space-x-8 text-sm font-medium ml-auto mr-6">
            <a href="#" className="hover:text-pink-400">NEW</a>
            <a href="#" className="hover:text-pink-400">FACE</a>
            <a href="#" className="hover:text-pink-400">EYES</a>
            <a href="#" className="hover:text-pink-400">LIPS</a>
            <a href="#" className="hover:text-pink-400">SKIN</a>
            <a href="#" className="hover:text-pink-400">OTHERS</a>
            <a href="#" className="hover:text-pink-400">SALE</a>
            <a href="#" className="hover:text-pink-400">HIGHLIGHT</a>
        </div>

        <div className="cursor-pointer">
            <img
                src="/search.webp"
                alt="search"
                className="w-6 h-6 object-contain"
            />
        </div>

        </nav>
    );
}