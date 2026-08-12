import React, { useEffect, useRef } from "react";
import {
  Search,
  User,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Premium Camera",
    price: "$599",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
  },
  {
    id: 2,
    name: "Luxury Watch",
    price: "$299",
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d",
  },
  {
    id: 3,
    name: "Smartphone",
    price: "$799",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
  },
  {
    id: 4,
    name: "Laptop",
    price: "$999",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
  },
  {
    id: 5,
    name: "Backpack",
    price: "$89",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
  },
  {
    id: 6,
    name: "Sunglasses",
    price: "$129",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
  },
  {
    id: 7,
    name: "Sneakers",
    price: "$159",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
  },
  {
    id: 8,
    name: "Perfume",
    price: "$99",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601",
  },
  {
    id: 9,
    name: "Home Decor",
    price: "$199",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6",
  },
  {
    id: 10,
    name: "Indoor Plant",
    price: "$49",
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411",
  },
];

const testimonials = [
  {
    name: "Rohit Sharma",
    text: "Amazing quality products and fast delivery. Highly recommended!",
  },
  {
    name: "Sneha Patel",
    text: "Great customer service and premium quality. Will shop again!",
  },
  {
    name: "Amit Verma",
    text: "Very satisfied with my purchase. Best shopping experience!",
  },
];

function App() {
  const sliderRef = useRef(null);

  // Automatically slide products
  useEffect(() => {
    const slider = sliderRef.current;

    if (!slider) return;

    const interval = setInterval(() => {
      const maxScroll = slider.scrollWidth - slider.clientWidth;

      if (slider.scrollLeft >= maxScroll - 10) {
        // Go back to first product
        slider.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      } else {
        // Move to next products
        slider.scrollBy({
          left: 280,
          behavior: "smooth",
        });
      }
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  // Manual left button
  const scrollLeft = () => {
    sliderRef.current?.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  };

  // Manual right button
  const scrollRight = () => {
    sliderRef.current?.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">

      {/* ================= NAVBAR ================= */}
      <nav className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          {/* Logo */}
          <a
            href="#home"
            className="text-2xl font-bold text-blue-600"
          >
            ShopEase
          </a>

          {/* Navigation Links */}
          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#home"
              className="font-medium transition hover:text-blue-600"
            >
              Home
            </a>

            <a
              href="#products"
              className="font-medium transition hover:text-blue-600"
            >
              Products
            </a>

            <a
              href="#testimonials"
              className="font-medium transition hover:text-blue-600"
            >
              Testimonials
            </a>

            <a
              href="#about"
              className="font-medium transition hover:text-blue-600"
            >
              About Us
            </a>

            <a
              href="#contact"
              className="font-medium transition hover:text-blue-600"
            >
              Contact
            </a>
          </div>

          {/* Navbar Icons */}
          <div className="flex items-center gap-5">
            <Search
              size={21}
              className="cursor-pointer transition hover:text-blue-600"
            />

            <User
              size={21}
              className="hidden cursor-pointer transition hover:text-blue-600 sm:block"
            />

            <div className="relative">
              <ShoppingCart
                size={21}
                className="cursor-pointer transition hover:text-blue-600"
              />

              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] text-white">
                0
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* ================= HERO SECTION ================= */}
      <section
        id="home"
        className="bg-gradient-to-r from-blue-50 to-indigo-50"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2">

          {/* Hero Text */}
          <div>

            <p className="mb-3 font-semibold tracking-wide text-blue-600">
              WELCOME TO SHOEASE
            </p>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
              Discover Amazing
              <span className="block text-blue-600">
                Products for You
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              Quality products, best prices and exceptional service.
              Discover everything you need in one place.
            </p>

            <div className="mt-8 flex gap-4">

              <a
                href="#products"
                className="rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white shadow-lg transition hover:bg-blue-700"
              >
                Shop Now
              </a>

              <a
                href="#about"
                className="rounded-xl border border-gray-300 bg-white px-8 py-3 font-semibold transition hover:border-blue-600 hover:text-blue-600"
              >
                Learn More
              </a>

            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">

            <div className="absolute -inset-4 rounded-3xl bg-blue-200/30 blur-2xl"></div>

            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80"
              alt="Shopping"
              className="relative h-[350px] w-full rounded-3xl object-cover shadow-2xl sm:h-[420px]"
            />

          </div>

        </div>
      </section>

      {/* ================= PRODUCTS SECTION ================= */}
      <section
        id="products"
        className="px-6 py-20"
      >
        <div className="mx-auto max-w-7xl">

          {/* Section Heading */}
          <div className="mb-10 text-center">

            <p className="font-semibold text-blue-600">
              OUR COLLECTION
            </p>

            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              Explore Our Products
            </h2>

            <p className="mt-3 text-gray-500">
              Products automatically slide every 2.5 seconds
            </p>

          </div>

          {/* Carousel */}
          <div className="relative">

            {/* Left Arrow */}
            <button
              onClick={scrollLeft}
              className="absolute left-0 top-1/2 z-20 hidden h-12 w-12 -translate-x-5 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition hover:bg-blue-600 hover:text-white md:flex"
            >
              <ChevronLeft size={25} />
            </button>

            {/* Products */}
            <div
              ref={sliderRef}
              className="flex gap-5 overflow-x-auto scroll-smooth px-1 pb-5 snap-x snap-mandatory scrollbar-hide"
            >

              {products.map((product) => (
                <div
                  key={product.id}
                  className="min-w-[240px] snap-start overflow-hidden rounded-2xl border bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl sm:min-w-[270px]"
                >

                  {/* Product Image */}
                  <div className="overflow-hidden">

                    <img
                      src={`${product.image}?auto=format&fit=crop&w=600&q=80`}
                      alt={product.name}
                      className="h-64 w-full object-cover transition duration-500 hover:scale-110"
                    />

                  </div>

                  {/* Product Details */}
                  <div className="p-5">

                    <h3 className="text-lg font-semibold">
                      {product.name}
                    </h3>

                    {/* Stars */}
                    <div className="mt-2 flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={15}
                          className="fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>

                    {/* Price and Button */}
                    <div className="mt-5 flex items-center justify-between">

                      <span className="text-xl font-bold text-blue-600">
                        {product.price}
                      </span>

                      <button className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600">
                        View
                      </button>

                    </div>

                  </div>
                </div>
              ))}

            </div>

            {/* Right Arrow */}
            <button
              onClick={scrollRight}
              className="absolute right-0 top-1/2 z-20 hidden h-12 w-12 translate-x-5 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition hover:bg-blue-600 hover:text-white md:flex"
            >
              <ChevronRight size={25} />
            </button>

          </div>

          {/* Mobile Swipe Hint */}
          <p className="mt-3 text-center text-sm text-gray-400 md:hidden">
            ← Swipe left or right →
          </p>

        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section
        id="testimonials"
        className="bg-gray-50 px-6 py-20"
      >
        <div className="mx-auto max-w-7xl">

          {/* Heading */}
          <div className="mb-12 text-center">

            <p className="font-semibold text-blue-600">
              TESTIMONIALS
            </p>

            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              What Our Customers Say
            </h2>

            <p className="mt-3 text-gray-500">
              Loved by thousands of happy customers
            </p>

          </div>

          {/* Testimonials */}
          <div className="grid gap-6 md:grid-cols-3">

            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="rounded-2xl border bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >

                {/* Quote */}
                <div className="text-5xl font-bold text-blue-600">
                  "
                </div>

                {/* Review */}
                <p className="mt-3 leading-7 text-gray-600">
                  {testimonial.text}
                </p>

                {/* Stars */}
                <div className="mt-5 flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* User */}
                <div className="mt-6 flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
                    {testimonial.name.charAt(0)}
                  </div>

                  <div>
                    <h4 className="font-semibold">
                      {testimonial.name}
                    </h4>

                    <p className="text-sm text-gray-500">
                      Verified Buyer
                    </p>
                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section
        id="about"
        className="px-6 py-20"
      >
        <div className="mx-auto max-w-4xl text-center">

          <p className="font-semibold text-blue-600">
            ABOUT US
          </p>

          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Why Choose ShopEase?
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            We bring you carefully selected products with excellent
            quality, affordable prices and a smooth shopping experience.
            Our goal is to make online shopping simple, convenient and
            enjoyable for everyone.
          </p>

          {/* Features */}
          <div className="mt-10 grid gap-5 sm:grid-cols-3">

            <div className="rounded-2xl bg-blue-50 p-6">
              <h3 className="text-lg font-bold">
                Quality
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Carefully selected premium products.
              </p>
            </div>

            <div className="rounded-2xl bg-blue-50 p-6">
              <h3 className="text-lg font-bold">
                Best Prices
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Great products at affordable prices.
              </p>
            </div>

            <div className="rounded-2xl bg-blue-50 p-6">
              <h3 className="text-lg font-bold">
                Fast Delivery
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Quick and reliable delivery service.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer
        id="contact"
        className="bg-gray-900 px-6 py-12 text-white"
      >
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-10 md:grid-cols-3">

            {/* Logo */}
            <div>
              <h2 className="text-2xl font-bold text-blue-400">
                ShopEase
              </h2>

              <p className="mt-4 max-w-sm text-gray-400">
                Your one-stop destination for quality products
                at affordable prices.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold">
                Quick Links
              </h3>

              <div className="mt-4 flex flex-col gap-2 text-gray-400">
                <a href="#home" className="hover:text-white">
                  Home
                </a>

                <a href="#products" className="hover:text-white">
                  Products
                </a>

                <a href="#testimonials" className="hover:text-white">
                  Testimonials
                </a>

                <a href="#about" className="hover:text-white">
                  About
                </a>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold">
                Contact
              </h3>

              <div className="mt-4 space-y-2 text-gray-400">
                <p>support@shopease.com</p>
                <p>+91 98765 43210</p>
                <p>India</p>
              </div>
            </div>

          </div>

          <div className="mt-10 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
            © 2026 ShopEase. All rights reserved.
          </div>

        </div>
      </footer>

    </div>
  );
}

export default App;