import { Link } from "react-router-dom";
import AgricultureImage from "../../assets/agriculture-photo.jpg";
import ImportExportImage from "../../assets/trade-photo.jpg";
import DistributionImage from "../../assets/distribution-photo.jpg";
import RetailImage from "../../assets/retail-photo.jpg";
import RealEstateImage from "../../assets/real-estate-photo.jpg";

const businessAreas = [
  {
    title: "Agriculture Production & Processing",
    description:
      "Supporting agricultural production and processing to bring quality farm products to market.",
    image: AgricultureImage,
    alt: "Sunrise over cultivated farmland",
  },
  {
    title: "Import & Export",
    description:
      "Connecting domestic and international markets through the import and export of diverse goods.",
    image: ImportExportImage,
    alt: "Cargo ship and containers at an international port",
  },
  {
    title: "Dealership & Distribution",
    description:
      "Building reliable supply relationships through product dealership and distribution.",
    image: DistributionImage,
    alt: "Goods stored in a distribution warehouse",
  },
  {
    title: "Household Goods & Clothing",
    description:
      "Retailing household essentials and clothing to serve everyday consumer needs.",
    image: RetailImage,
    alt: "Clothing displayed in a retail shop",
  },
  {
    title: "Real Estate",
    description:
      "Developing opportunities across property, construction, buying, and selling.",
    image: RealEstateImage,
    alt: "Modern residential property",
  },
];

const Home = () => (
  <main>
    <section
      className="relative flex min-h-[620px] items-center justify-center overflow-hidden bg-cover bg-center px-4 py-24 text-center sm:px-6 lg:px-8"
      style={{ backgroundImage: `url(${AgricultureImage})` }}
    >
      <div className="absolute inset-0 bg-slate-950/45" />
      <div className="relative z-10 mx-auto max-w-4xl text-white">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-amber-200">
          Agriculture · Trade · Distribution · Retail · Real Estate
        </p>
        <h1 className="mb-6 font-serif text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
          Panchashil Group
          <span className="mt-2 block text-amber-200">
            Growing opportunity through trusted trade
          </span>
        </h1>
        <p className="mx-auto mb-9 max-w-3xl text-lg leading-relaxed text-white/90 sm:text-xl">
          We bring together agricultural production and processing, import and
          export, product dealership, retail trading, and real estate
          opportunities to create lasting value.
        </p>
        <Link
          to="/services"
          className="inline-flex rounded-full bg-amber-400 px-8 py-3 font-semibold text-slate-950 transition hover:bg-amber-300"
        >
          Explore Our Business
        </Link>
      </div>
    </section>

    <section className="bg-gradient-to-br from-emerald-50 via-white to-amber-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-700">
            What We Do
          </p>
          <h2 className="font-serif text-3xl font-semibold text-slate-800 sm:text-4xl">
            Our Core Business Areas
          </h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {businessAreas.map((area) => (
            <article
              key={area.title}
              className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={area.image}
                alt={area.alt}
                className="h-52 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="mb-3 font-serif text-xl font-semibold text-slate-800">
                  {area.title}
                </h3>
                <p className="leading-relaxed text-slate-600">
                  {area.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
        <img
          src={ImportExportImage}
          alt="Cargo ship carrying goods between markets"
          className="h-80 w-full rounded-3xl object-cover shadow-lg"
        />
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-700">
            Our Mission
          </p>
          <h2 className="mb-5 font-serif text-3xl font-semibold text-slate-800">
            Quality products. Reliable partnerships. Sustainable opportunity.
          </h2>
          <p className="mb-7 text-lg leading-relaxed text-slate-600">
            To develop a sustainable and diversified business by delivering
            quality agricultural products, facilitating domestic and
            international trade, providing reliable products to consumers,
            and developing responsible real estate opportunities.
          </p>
          <Link
            to="/about"
            className="font-semibold text-emerald-800 underline decoration-amber-500 decoration-2 underline-offset-4 hover:text-emerald-600"
          >
            Learn about Panchashil
          </Link>
        </div>
      </div>
    </section>

    <section className="bg-emerald-900 px-4 py-16 text-center text-white sm:px-6 lg:px-8">
      <h2 className="mb-4 font-serif text-3xl font-semibold">
        Let’s build a trusted business relationship
      </h2>
      <p className="mx-auto mb-8 max-w-2xl text-lg text-white/80">
        Contact us to discuss agricultural products, trade, dealership, or
        retail and real estate opportunities.
      </p>
      <Link
        to="/contact"
        className="inline-flex rounded-full bg-amber-400 px-8 py-3 font-semibold text-slate-950 transition hover:bg-amber-300"
      >
        Contact Us
      </Link>
    </section>
  </main>
);

export default Home;
