import Link from "next/link";
import "./globals.css";
import { Playfair_Display, Poppins } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
});

const categories = [
  {
    title: "Baby Collection",
    description: "Soft, comfortable & adorable outfits for newborns.",
    image: "/baby-collection.jpg",
  },
  {
    title: "Girls Fashion",
    description: "Beautiful frocks, dresses and casual wear.",
    image: "/girls-collection.jpg",
  },
  {
    title: "Boys Fashion",
    description: "Stylish shirts, jeans and traditional wear.",
    image: "/boys-collection.webp",
  },
];

const features = [
  { title: "Premium Quality", icon: "✦" },
  { title: "Affordable Prices", icon: "✦" },
  { title: "Fast Delivery", icon: "✦" },
  { title: "Happy Customers", icon: "✦" },
];

export default function Home() {
  return (
    <main className={`${playfair.variable} ${poppins.variable} min-h-screen bg-black font-[var(--font-body)] text-[#f3ead6]`}>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-[#caa646]/30 bg-black/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/sultan.jpeg"
              alt="Sultan Garments logo"
              className="h-10 w-10 rounded-full object-cover"
            />
            <h1 className="font-[var(--font-heading)] text-2xl tracking-wide text-[#e9c565]">
              Sultan <span className="text-[#f3ead6]">Garments</span>
            </h1>
          </Link>

          <div className="hidden gap-10 text-sm uppercase tracking-widest text-[#f3ead6]/80 md:flex">
            <Link href="/" className="transition hover:text-[#e9c565]">
              Home
            </Link>
            <Link href="#collection" className="transition hover:text-[#e9c565]">
              Collection
            </Link>
            <Link href="#about" className="transition hover:text-[#e9c565]">
              About
            </Link>
            <Link href="#contact" className="transition hover:text-[#e9c565]">
              Contact
            </Link>
          </div>

          <button className="hidden rounded-full border border-[#e9c565] px-6 py-2 text-sm uppercase tracking-widest text-[#e9c565] transition hover:bg-[#e9c565] hover:text-black md:block">
            Shop Now
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#caa646]/20">
        <div className="absolute inset-0">
          <img
            src="sultan-shop.jpg"
            alt="Sultan Garments kids fashion"
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-32 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[#e9c565]">
            Est. Craftsmanship for Little Ones
          </p>

          <h2 className="mb-6 font-[var(--font-heading)] text-5xl font-bold leading-tight text-[#f3ead6] md:text-6xl">
            Kids Wear, <span className="text-[#e9c565]">Elevated</span>
          </h2>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-[#f3ead6]/80">
            Welcome to <strong className="text-[#e9c565]">Sultan Garments</strong>.
            Discover premium quality clothes for babies, boys, and girls,
            crafted with care and priced for every family.
          </p>

          <button className="rounded-full bg-[#e9c565] px-10 py-4 text-sm font-semibold uppercase tracking-widest text-black transition hover:scale-105 hover:bg-[#f3ead6]">
            Shop Now
          </button>
        </div>
      </section>

      {/* Categories */}
      <section id="collection" className="mx-auto max-w-7xl px-6 py-24">
        <p className="mb-3 text-center text-xs uppercase tracking-[0.4em] text-[#e9c565]">
          Curated For You
        </p>
        <h2 className="mb-16 text-center font-[var(--font-heading)] text-4xl font-bold text-[#f3ead6]">
          Our Collection
        </h2>

        <div className="grid gap-10 md:grid-cols-3">
          {categories.map((item) => (
            <div
              key={item.title}
              className="group overflow-hidden rounded-2xl border border-[#caa646]/20 bg-[#0d0d0d] shadow-lg transition hover:-translate-y-2 hover:border-[#e9c565]/60 hover:shadow-2xl"
            >
              <div className="relative h-72 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              </div>

              <div className="p-6">
                <h3 className="mb-2 font-[var(--font-heading)] text-2xl font-bold text-[#e9c565]">
                  {item.title}
                </h3>
                <p className="text-[#f3ead6]/70">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose */}
      <section className="border-y border-[#caa646]/20 bg-[#0d0d0d] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-14 text-center font-[var(--font-heading)] text-4xl font-bold text-[#f3ead6]">
            Why Choose <span className="text-[#e9c565]">Sultan Garments</span>?
          </h2>

          <div className="grid gap-8 md:grid-cols-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-xl border border-[#caa646]/20 bg-black p-8 text-center shadow transition hover:border-[#e9c565]/60"
              >
                <div className="mb-3 text-2xl text-[#e9c565]">{f.icon}</div>
                <h3 className="text-lg font-semibold text-[#f3ead6]">
                  {f.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-5xl px-6 py-24 text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.4em] text-[#e9c565]">
          Our Story
        </p>
        <h2 className="mb-6 font-[var(--font-heading)] text-4xl font-bold text-[#f3ead6]">
          About Us
        </h2>

        <p className="text-lg leading-8 text-[#f3ead6]/80">
          Sultan Garments specializes in stylish and comfortable kids&apos;
          clothing. We believe every child deserves quality fashion at
          affordable prices. Our collection includes casual wear, party
          wear, seasonal outfits and much more.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[#0d0d0d] py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.4em] text-[#e9c565]">
            Get In Touch
          </p>
          <h2 className="mb-10 font-[var(--font-heading)] text-4xl font-bold text-[#f3ead6]">
            Contact Us
          </h2>

          <div className="mx-auto flex max-w-md flex-col gap-4 text-[#f3ead6]/80">
            <p>📍 Sultan Garments</p>
            <p>📞 +92 300 1234567</p>
            <p>✉️ info@sultangarments.com</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#caa646]/20 bg-black py-6 text-center text-sm text-[#f3ead6]/60">
        © {new Date().getFullYear()} Sultan Garments. All Rights Reserved.
      </footer>
    </main>
  );
}