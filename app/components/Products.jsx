export default function Products() {
    return (
        <section className="px-16 py-12">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            

            <div className="border p-6 h-[300px] flex flex-col">
            <h2 className="text-lg mb-4 font-bold">Foundation</h2>
            <img 
                src="/foundation.jpg" 
                className="flex-1 object-contain"
            />
            </div>

            <div className="border p-6 h-[300px] flex flex-col">
            <h2 className="text-lg mb-4 font-bold">Lipstick</h2>
            <img 
                src="/lipstick.jpg" 
                className="flex-1 object-contain"
            />
            </div>

            <div className="border p-6 h-[300px] flex flex-col">
            <h2 className="text-lg mb-4 font-bold">Powder</h2>
            <img 
                src="/powder.jpg" 
                className="flex-1 object-contain"
            />
            </div>

        </div>

        </section>
    );
}