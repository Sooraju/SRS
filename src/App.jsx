import React from "react";
import logo from './image.png'

export default function App() {
  return (
    <div className="min-h-screen font-sans text-gray-800">
      {/* Navbar */}
      <nav className="bg-gradient-to-r from-blue-900 to-blue-700 text-white px-8 py-4 flex justify-between items-center shadow-lg">
        <div className="flex items-center gap-4">
          <div className="bg-white p-2 rounded-lg shadow-md">
            <img
              src={logo}
              alt="SRY Logo"
              className="h-12 w-12 object-contain"
            />
          </div>
          <h1 className="text-xl font-bold tracking-wide">
            SRY Private Limited
          </h1>
        </div>

        <ul className="flex space-x-8 text-sm font-medium">
          <li><a href="#home" className="hover:text-gray-200">Home</a></li>
          <li><a href="#about" className="hover:text-gray-200">About</a></li>
          <li><a href="#services" className="hover:text-gray-200">Services</a></li>
          <li><a href="#contact" className="hover:text-gray-200">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="home" className="px-6 py-20 bg-gradient-to-br from-blue-50 to-white text-center">
        <h2 className="text-4xl font-bold mb-6 text-blue-900">
          Localized Mapping Solutions for Smart Spaces
        </h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-600">
          SRY Private Limited delivers customized indoor and localized mapping
          solutions designed specifically for individual buildings and controlled
          environments.
        </p>
      </section>

      {/* About */}
      <section id="about" className="px-6 py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6 text-center">About Us</h2>
        <p className="text-gray-700 text-center max-w-4xl mx-auto leading-relaxed text-lg">
          We are a technology-focused company building tailor-made localized maps
          for specific buildings. Our solutions go beyond generic mapping by
          offering space-aware designs, accurate navigation, and user interfaces
          personalized to the environment.
        </p>
      </section>

      {/* Services – CENTERED & ATTRACTIVE */}
      <section id="services" className="px-6 py-20 bg-gray-50">
        <h2 className="text-3xl font-semibold mb-12 text-center">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3 text-blue-900">Localized Building Mapping</h3>
            <p className="text-gray-600">
              High-precision digital maps developed for individual buildings such
              as campuses, hospitals, offices, and commercial spaces.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3 text-blue-900">Customized Map Services</h3>
            <p className="text-gray-600">
              Map-based services customized to the layout, flow, and functional
              requirements of each specific environment.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3 text-blue-900">Personalized UI Design</h3>
            <p className="text-gray-600">
              Clean and intuitive user interfaces designed to match the space,
              ensuring easy navigation and clarity for users.
            </p>
          </div>
        </div>
      </section>

      {/* Contact – ONE ROW */}
      <section id="contact" className="px-6 py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold mb-10 text-center">Contact Us</h2>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-blue-50 p-6 rounded-xl">
            <p className="font-semibold text-blue-900">Email</p>
            <p className="text-gray-700">soorajugaonkar@gmail.com</p>
          </div>
          <div className="bg-blue-50 p-6 rounded-xl">
            <p className="font-semibold text-blue-900">Phone</p>
            <p className="text-gray-700">9591574277</p>
          </div>
          <div className="bg-blue-50 p-6 rounded-xl">
            <p className="font-semibold text-blue-900">Location</p>
            <p className="text-gray-700">Mangalore, Karnataka, India</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white text-center py-6 text-sm">
        © 2025 SRY Private Limited. All Rights Reserved. | Privacy Policy | Terms & Conditions
      </footer>
    </div>
  );
}
