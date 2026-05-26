"use client";

import {
  FaWhatsapp,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Home() {
  return (
    <main className="bg-white text-gray-800">

      {/* HERO SECTION */}
      <section
        className="h-screen flex items-center justify-center text-white text-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="bg-black/60 p-10 rounded-2xl">
          <h1 className="text-5xl font-bold mb-4">
            Welcome to Royal Taste 🍽️
          </h1>
          <p className="text-lg mb-6">
            Fresh food. Real flavor. Zero disappointment.
          </p>
          <button className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-lg text-lg">
            Book a Table
          </button>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200&auto=format&fit=crop"
          className="rounded-xl"
        />
        <div>
          <h2 className="text-4xl font-bold mb-4">About Us</h2>
          <p className="text-gray-600 text-lg">
            We are a premium restaurant serving handcrafted meals made with fresh ingredients.
            Our chefs combine tradition with modern taste to deliver unforgettable dishes.
          </p>
        </div>
      </section>

      {/* MENU */}
      <section className="bg-gray-100 py-20 px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Popular Menu
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {[
            {
              name: "Cheese Burger",
              price: "₹299",
              img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop",
            },
            {
              name: "Veg Pizza",
              price: "₹499",
              img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop",
            },
            {
              name: "Cream Pasta",
              price: "₹399",
              img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=1200&auto=format&fit=crop",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition"
            >
              <img src={item.img} className="h-60 w-full object-cover" />
              <div className="p-5">
                <h3 className="text-2xl font-bold">{item.name}</h3>
                <p className="text-red-500 text-xl mt-2">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-20 px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Food Gallery
        </h2>

        <div className="grid md:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {[
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
            "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
            "https://images.unsplash.com/photo-1555939594-58d7cb561ad1",
          ].map((img, i) => (
            <img
              key={i}
              src={img}
              className="rounded-xl h-72 w-full object-cover"
            />
          ))}
        </div>
      </section>

      {/* BOOKING */}
      <section className="bg-red-500 text-white py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-10">
            Book Your Table
          </h2>

          <form className="grid gap-5">
            <input
              type="text"
              placeholder="Your Name"
              className="p-4 rounded-lg text-black"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-4 rounded-lg text-black"
            />
            <input
              type="date"
              className="p-4 rounded-lg text-black"
            />
            <textarea
              placeholder="Special Request"
              className="p-4 rounded-lg text-black"
            />
            <button className="bg-black py-4 rounded-lg hover:bg-gray-900">
              Submit Reservation
            </button>
          </form>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-gray-900 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

          <div className="flex items-center gap-3">
            <FaPhoneAlt />
            <span>+91 9876543210</span>
          </div>

          <div className="flex items-center gap-3">
            <FaMapMarkerAlt />
            <span>Lucknow, India</span>
          </div>

          <div>
            <h3 className="font-bold mb-2">Opening Hours</h3>
            <p>10 AM - 11 PM</p>
          </div>

        </div>
      </section>

      {/* WHATSAPP FLOAT */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 p-4 rounded-full text-white text-3xl shadow-lg hover:scale-110 transition"
      >
        <FaWhatsapp />
      </a>

    </main>
  );
}