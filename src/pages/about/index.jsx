import { Link } from "react-router-dom";
import Header from "../../components/common/header";
import Footer from "../../components/common/footer";
import AgricultureImage from "../../assets/agriculture-photo.jpg";
import ImportExportImage from "../../assets/trade-photo.jpg";
import DistributionImage from "../../assets/distribution-photo.jpg";
import RetailImage from "../../assets/retail-photo.jpg";
import RealEstateImage from "../../assets/real-estate-photo.jpg";

const businessAreas = [
  {
    title: "Agriculture Production & Processing",
    description:
      "We focus on agricultural production and processing, supporting the development of agricultural products and bringing quality farm products to market.",
    image: AgricultureImage,
    alt: "Sunrise over cultivated farmland",
  },
  {
    title: "Import & Export",
    description:
      "We engage in the import and export of various goods, connecting domestic and international markets through commercial trade.",
    image: ImportExportImage,
    alt: "Cargo ship and containers at an international port",
  },
  {
    title: "Dealership & Distribution",
    description:
      "We undertake dealership and distribution of various products, focusing on reliable supply and long-term business relationships.",
    image: DistributionImage,
    alt: "Goods stored in a distribution warehouse",
  },
  {
    title: "Household Goods & Clothing",
    description:
      "We are involved in the retail trading of household goods and clothing to serve everyday consumer needs.",
    image: RetailImage,
    alt: "Clothing displayed in a retail shop",
  },
  {
    title: "Real Estate",
    description:
      "We pursue real estate opportunities through property development, construction, and property-related transactions.",
    image: RealEstateImage,
    alt: "Modern residential property",
  },
];

const About = () => (
  <>
    <Header />
    <main>
      <section
        className="relative flex min-h-[480px] items-center justify-center bg-cover bg-center px-4 py-20 text-center sm:px-6"
        style={{ backgroundImage: `url(${AgricultureImage})` }}
      >
        <div className="absolute inset-0 bg-slate-950/50" />
        <div className="relative z-10 max-w-4xl text-white">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-amber-200">
            About Our Business
          </p>
          <h1 className="mb-5 font-serif text-4xl font-semibold sm:text-5xl md:text-6xl">
            Panchashil Group
          </h1>
          <p className="text-lg leading-relaxed text-white/90 sm:text-xl">
            A diversified business organization serving markets through
            agriculture, trade, distribution, retail, and real estate.
          </p>
        </div>
      </section>

      <section className="bg-gradient-to-br from-emerald-50 via-white to-amber-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="mb-6 font-serif text-3xl font-semibold text-slate-800 sm:text-4xl">
            About Our Business
          </h2>
          <p className="text-lg leading-relaxed text-slate-600 sm:text-xl">
            We are a business organization engaged in agricultural production
            and processing, import and export, product dealership, and retail
            trading of household goods and clothing, as well as real estate.
            Our objective is to
            provide quality products, develop reliable business partnerships,
            and create sustainable business opportunities through diverse
            commercial activities.
          </p>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-3xl font-semibold text-slate-800 sm:text-4xl">
              Our Core Business Areas
            </h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {businessAreas.map((area) => (
              <article
                key={area.title}
                className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-100"
              >
                <img
                  src={area.image}
                  alt={area.alt}
                  className="h-64 w-full object-cover"
                />
                <div className="p-7">
                  <h3 className="mb-3 font-serif text-2xl font-semibold text-emerald-900">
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

      <section className="bg-emerald-900 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-200">
              Our Mission
            </p>
            <h2 className="mb-5 font-serif text-3xl font-semibold sm:text-4xl">
              Building a sustainable, diversified business
            </h2>
            <p className="text-lg leading-relaxed text-white/85">
              To develop a sustainable and diversified business by delivering
              quality agricultural products, facilitating domestic and
              international trade, providing reliable products to consumers,
              and developing responsible real estate opportunities.
            </p>
          </div>
          <img
            src={DistributionImage}
            alt="Goods stored in a distribution warehouse"
            className="h-80 w-full rounded-3xl object-cover"
          />
        </div>
      </section>

      <section className="px-4 py-16 text-center sm:px-6">
        <h2 className="mb-4 font-serif text-3xl font-semibold text-slate-800">
          Interested in working with us?
        </h2>
        <p className="mb-7 text-lg text-slate-600">
          We welcome conversations about products, partnerships, and trade.
        </p>
        <Link
          to="/contact"
          className="inline-flex rounded-full bg-amber-400 px-8 py-3 font-semibold text-slate-950 transition hover:bg-amber-300"
        >
          Get in Touch
        </Link>
      </section>
    </main>
    <Footer />
  </>
);

export default About;
