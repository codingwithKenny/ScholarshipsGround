export const metadata = {
  title:
    "ScholarshipGround | Fully Funded Scholarships, Internships & Study Abroad Opportunities",

  description:
    "Discover fully funded scholarships, internships, fellowships, jobs, and study abroad opportunities for international students. Find undergraduate, master's, PhD, and no IELTS scholarships worldwide.",

  keywords: [
    "fully funded scholarships",
    "scholarships for international students",
    "study abroad scholarships",
    "masters scholarships",
    "phd scholarships",
    "undergraduate scholarships",
    "scholarships without IELTS",
    "internships abroad",
    "global opportunities",
    "fellowships",
    "study in Europe",
    "study in Canada",
    "study in UK",
    "study in USA",
  ],

  metadataBase: new URL("https://www.scholarshipground.com"),

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title:
      "ScholarshipGround | Fully Funded Scholarships & Global Opportunities",

    description:
      "Explore verified fully funded scholarships, internships, fellowships, and study abroad opportunities for international students worldwide.",

    url: "https://www.scholarshipground.com/",
    siteName: "ScholarshipGround",
    type: "website",

    images: [
      {
        url: "https://www.scholarshipground.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "ScholarshipGround - Scholarships & Opportunities",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "ScholarshipGround | Fully Funded Scholarships Worldwide",

    description:
      "Find scholarships, internships, fellowships, and study abroad opportunities for international students.",

    images: ["https://www.scholarshipground.com/og-image.png"],
  },

  category: "education",
};


export const dynamic = "force-dynamic";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppCommunity from "./components/whatsapp";
import prisma from "@/lib/prisma";
import Newsletter from "./components/Newletter";

export default async function Home() {

  // Fetch latest scholarships
  const scholarships = await prisma.scholarship.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { createdAt: "desc" },
    take: 6,
  });

  // Trending scholarships
  const trending = await prisma.scholarship.findMany({
    where: { status: "PUBLISHED", trending: true },
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  // Popular scholarships (highest views)
  const popular = await prisma.scholarship.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { views: "desc" },
    take: 5,
  });

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Navbar */}
      <Navbar />

   

{/* Hero Section */}
<section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-teal-50 py-24 px-6 md:px-12">

  {/* Background colour decorations */}
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-blue-300/25 blur-3xl" />
    <div className="absolute -bottom-24 -right-20 h-96 w-96 rounded-full bg-teal-300/30 blur-3xl" />
    <div className="absolute top-1/3 left-1/4 h-48 w-48 rounded-full bg-yellow-200/30 blur-3xl" />
  </div>

  <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-7 text-center">
    <span className="rounded-full border border-teal-200 bg-white/70 px-5 py-2 text-sm font-medium text-teal-800 shadow-sm">
      Your gateway to global opportunities
    </span>

    <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
      Discover Scholarships
      <span className="block bg-gradient-to-r from-blue-950 via-blue-800 to-teal-500 bg-clip-text text-transparent">
        Worldwide
      </span>
    </h1>

    <p className="max-w-2xl text-base leading-8 text-gray-600 md:text-lg">
      Explore fully funded undergraduate, master's and PhD scholarships,
      internships and fellowships from trusted institutions around the world.
    </p>

    <form
      action="/scholarships"
      method="GET"
      className="mt-3 flex w-full max-w-2xl flex-col gap-3 rounded-xl border border-gray-200/80 bg-white p-2 shadow-xl shadow-blue-900/5 sm:flex-row"
    >
      <input
        type="text"
        name="search"
        placeholder="Search for scholarships, countries or opportunities..."
        className="min-w-0 flex-1 rounded-lg px-5 py-3 text-sm text-gray-700 outline-none placeholder:text-gray-400"
      />
      <button
        type="submit"
        className="rounded-lg bg-gradient-to-r from-blue-950 to-teal-500 px-7 py-3 font-semibold text-white shadow-md transition hover:opacity-90"
      >
        Search Opportunities
      </button>
    </form>

    <div className="flex flex-wrap justify-center gap-3 pt-2">
      {[
        { label: "Undergraduate", href: "/scholarships?degree=BSc" },
        { label: "Masters", href: "/scholarships?degree=MSc" },
        { label: "PhD", href: "/scholarships?degree=PhD" },
        { label: "Fully Funded", href: "/scholarships?filter=Fully Funded" },
      ].map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className="rounded-full border border-white bg-white/60 px-4 py-2 text-sm text-gray-700 shadow-sm transition hover:border-teal-300 hover:bg-white hover:text-teal-700"
        >
          {item.label}
        </Link>
      ))}
    </div>
  </div>
</section>

{/* Featured Scholarships */}
<section className="relative bg-white px-6 pb-20 pt-16 sm:px-12 lg:px-20">

  {/* Curved transition from hero */}
  <div className="absolute -top-10 left-0 h-11 w-full overflow-hidden">
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="h-full w-full">
      <path
        d="M0 0 H1440 V25 C1080 80 360 80 0 25 Z"
        fill="white"
      />
    </svg>
  </div>

  <div className="relative mx-auto max-w-7xl">
    <div className="mb-10 text-center">
      <span className="text-sm font-semibold uppercase tracking-widest text-teal-600">
        Explore opportunities
      </span>
      <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
        Featured Scholarships
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-500 md:text-base">
        Explore some of the latest opportunities available to students worldwide.
      </p>
    </div>

    {/* Scholarship Grid */}
    <div className="grid gap-6 md:grid-cols-3">
      {scholarships.map((sch) => (
        <div
          key={sch.id}
          className="flex overflow-hidden rounded-xl bg-white shadow transition hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="h-32 w-32 flex-shrink-0 overflow-hidden">
            <img
              src={sch.image || "/default-scholarship.jpg"}
              alt={sch.title}
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>

          <div className="flex flex-1 flex-col justify-between p-4">
            <div>
              <h3 className="text-xs font-semibold text-gray-900">
                {sch.title}
              </h3>
              <p className="mt-1 truncate text-xs text-gray-500">
                {sch.country} | {sch.degree}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                <span className="font-semibold">Posted:</span>{" "}
                {new Date(sch.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>

            <div className="mt-3">
              <Link
                href={`/scholarships/${sch.slug}`}
                className="inline-block rounded-full bg-gradient-to-r from-blue-950 to-teal-500 px-4 py-2 text-sm text-white shadow transition hover:scale-105"
              >
                Read More
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* Load More */}
    <div className="mt-10 text-center">
      <Link
        href="/scholarships"
        className="inline-block rounded-lg bg-gradient-to-r from-blue-950 to-teal-500 px-7 py-3 font-semibold text-white shadow transition hover:scale-105"
      >
        Load More
      </Link>
    </div>
  </div>
</section>


      {/* Community & Trending / Popular */}
      

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-6 bg-gray-100">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white shadow-lg rounded-xl p-8">
              <h3 className="text-xl font-semibold mb-4">1. Search</h3>
              <p className="text-gray-700">Find scholarships by degree, country, or funding type.</p>
            </div>
            <div className="bg-white shadow-lg rounded-xl p-8">
              <h3 className="text-xl font-semibold mb-4">2. Review</h3>
              <p className="text-gray-700">Check eligibility, benefits, and deadlines carefully before applying.</p>
            </div>
            <div className="bg-white shadow-lg rounded-xl p-8">
              <h3 className="text-xl font-semibold mb-4">3. Apply</h3>
              <p className="text-gray-700">Use the direct application link to submit your documents and apply.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Check Scholarship Status */}
      <section id="status" className="py-20 px-6 bg-blue-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Check Scholarship Status</h2>
          <p className="text-gray-700 mb-8">
            Enter a scholarship name to see if results are out or applications are open.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="text"
              placeholder="Enter scholarship name..."
              className="flex-1 px-5 py-4 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-400 shadow-md transition"
            />
            <button className="bg-gradient-to-r from-green-500 to-teal-500 px-6 py-4 rounded-lg font-semibold shadow-lg hover:scale-105 transition-transform text-white">
              Check
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">
        {/* WhatsApp / Community */}
        <div className="lg:col-span-1">
          <WhatsAppCommunity />
        </div>

        {/* Trending Scholarships */}
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow">
          <h3 className="text-xl font-semibold mb-4">🔥 Trending Scholarships</h3>
          <ul className="space-y-2 text-sm">
            {trending.map((sch) => (
              <li key={sch.id}>
                <Link href={`/scholarships/${sch.slug}`} className="hover:text-blue-600 transition">
                  {sch.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/scholarships?trending=true"
            className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:underline"
          >
            Load More →
          </Link>
        </div>

        {/* Popular Scholarships */}
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow">
          <h3 className="text-xl font-semibold mb-4">⭐ Popular Scholarships</h3>
          <ul className="space-y-2 text-sm">
            {popular.map((sch) => (
              <li key={sch.id}>
                <Link href={`/scholarships/${sch.slug}`} className="hover:text-blue-600 transition">
                  {sch.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/scholarships?sort=popular"
            className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:underline"
          >
            Load More →
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center text-gray-900">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <Link href="/scholarships?degree=BSc" className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-2xl hover:scale-105 transition transform border-l-4 border-teal-400">
            <p className="font-semibold text-gray-900">Undergraduate</p>
          </Link>
          <Link href="/scholarships?degree=MSc" className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-2xl hover:scale-105 transition transform border-l-4 border-teal-400">
            <p className="font-semibold text-gray-900">Masters</p>
          </Link>
          <Link href="/scholarships?degree=PhD" className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-2xl hover:scale-105 transition transform border-l-4 border-teal-400">
            <p className="font-semibold text-gray-900">PhD</p>
          </Link>
          <Link href="/scholarships?filter=Fully Funded" className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-2xl hover:scale-105 transition transform border-l-4 border-green-400">
            <p className="font-semibold text-gray-900">Fully Funded</p>
          </Link>
          <Link href="/scholarships?filter=Partial Funding" className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-2xl hover:scale-105 transition transform border-l-4 border-green-400">
            <p className="font-semibold text-gray-900">Partial Funding</p>
          </Link>
          <Link href="/scholarships?country=Europe" className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-2xl hover:scale-105 transition transform border-l-4 border-blue-400">
            <p className="font-semibold text-gray-900">Study in Europe</p>
          </Link>
          <Link href="/scholarships?country=USA" className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-2xl hover:scale-105 transition transform border-l-4 border-blue-400">
            <p className="font-semibold text-gray-900">Study in United States</p>
          </Link>
          <Link href="/scholarships?country=Canada" className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-2xl hover:scale-105 transition transform border-l-4 border-blue-400">
            <p className="font-semibold text-gray-900">Study in Canada</p>
          </Link>
        </div>
      </section>

      {/* Top Destinations */}
      <section id="top-countries" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900">Top Scholarship Destinations</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {["USA", "UK", "Germany", "Canada"].map((country, i) => (
              <div key={i} className="bg-gray-50 shadow-lg rounded-xl p-6 hover:shadow-2xl hover:scale-105 transition transform">
                <p className="font-semibold text-gray-900">{country}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-6 bg-gray-100">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900">Success Stories</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white shadow-lg rounded-xl p-6">
              <p className="text-gray-700 mb-4">"Thanks to ScholarshipGround, I received a fully funded masters scholarship in Germany!"</p>
              <span className="font-semibold text-gray-900">– Jane Doe</span>
            </div>
            <div className="bg-white shadow-lg rounded-xl p-6">
              <p className="text-gray-700 mb-4">"This platform helped me find the perfect scholarship for my PhD in the USA."</p>
              <span className="font-semibold text-gray-900">– John Smith</span>
            </div>
            <div className="bg-white shadow-lg rounded-xl p-6">
              <p className="text-gray-700 mb-4">"Easy to use, accurate, and reliable. Got my dream scholarship!"</p>
              <span className="font-semibold text-gray-900">– Aisha Bello</span>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
     <Newsletter/>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">About ScholarshipGround</h2>
          <p className="text-gray-700 text-lg md:text-xl">
            ScholarshipGround provides verified global scholarship opportunities
            for students seeking undergraduate, masters, and doctoral funding.
            We link directly to official sources to ensure accuracy and trust.
          </p>
        </div>
      </section>
    </div>
  );
}