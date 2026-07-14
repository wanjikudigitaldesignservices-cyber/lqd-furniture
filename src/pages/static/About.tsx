

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold font-serif mb-8 text-[#2B2119]">About LQD Furniture</h1>
      
      <div className="space-y-6 text-[#47563F] leading-relaxed">
        <p className="text-lg">
          At LQD Furniture, we believe that your home should be a reflection of your lifestyle—modern, comfortable, and uniquely yours. 
          Based in the heart of Nairobi, Kenya, we source and curate a collection of premium furniture designed for contemporary living spaces.
        </p>

        <img 
          src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=1200&q=80" 
          alt="Modern living space in Nairobi" 
          className="w-full h-[400px] object-cover rounded-xl my-8"
        />

        <h2 className="text-2xl font-bold font-serif text-[#2B2119] mt-12 mb-4">Our Story</h2>
        <p>
          Founded in 2020, LQD Furniture was born out of a desire to bring high-quality, modern minimalist furniture to the East African market. 
          We noticed a gap between overpriced imported brands and mass-produced local items that lacked durability. 
          By partnering with skilled local artisans and ethical international suppliers, we bring you pieces that are both breathtakingly beautiful and built to last.
        </p>

        <h2 className="text-2xl font-bold font-serif text-[#2B2119] mt-12 mb-4">Our Craftsmanship</h2>
        <p>
          We take pride in our material selection. From solid Kenyan Mahogany (Mvuli) to premium synthetic rattan for outdoor durability, 
          every piece in our collection is rigorously tested. Our joinery techniques blend traditional woodworking with modern precision, 
          ensuring your furniture remains sturdy for generations.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-[#fcfaf8] p-6 rounded-xl border border-[#e5dcd1] text-center">
            <h3 className="font-bold text-[#2B2119] mb-2">Locally Sourced</h3>
            <p className="text-sm">We prioritize local Kenyan timber and talent, empowering the local economy.</p>
          </div>
          <div className="bg-[#fcfaf8] p-6 rounded-xl border border-[#e5dcd1] text-center">
            <h3 className="font-bold text-[#2B2119] mb-2">Modern Design</h3>
            <p className="text-sm">Clean lines, neutral palettes, and functional minimalism are at our core.</p>
          </div>
          <div className="bg-[#fcfaf8] p-6 rounded-xl border border-[#e5dcd1] text-center">
            <h3 className="font-bold text-[#2B2119] mb-2">Sustainable</h3>
            <p className="text-sm">Eco-friendly finishes and responsibly harvested materials for a greener tomorrow.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
