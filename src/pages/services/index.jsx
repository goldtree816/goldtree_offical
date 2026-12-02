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
    number: "01",
    title: "Agriculture Production & Processing",
    description:
      "We support agricultural production and processing, helping develop farm products and bring quality produce to the market.",
    focus: [
      "Agricultural production",
      "Product processing",
      "Quality farm products",
    ],
    image: AgricultureImage,
    alt: "Sunrise over cultivated farmland",
  },
  {
    number: "02",
    title: "Import & Export",
    description:
      "We connect domestic and international markets through commercial trade in a variety of goods.",
    focus: [
      "Import and export trade",
      "Domestic and international markets",
      "Commercial partnerships",
    ],
    image: ImportExportImage,
    alt: "Cargo ship and containers at an international port",
  },
  {
    number: "03",
    title: "Dealership & Distribution",
    description:
      "We undertake product dealership and distribution with an emphasis on dependable supply and business relationships.",
    focus: [
      "Product dealership",
      "Distribution",
      "Reliable supply relationships",
    ],
    image: DistributionImage,
    alt: "Goods stored in a distribution warehouse",
  },
  {
    number: "04",
    title: "Household Goods & Clothing",
    description:
      "We retail household goods and clothing, offering products that meet the everyday needs of consumers.",
    focus: [
      "Household goods",
      "Clothing",
      "Retail trading",
    ],
    image: RetailImage,
    alt: "Clothing displayed in a retail shop",
  },
  {
    number: "05",
    title: "Real Estate",
    description:
      "We develop and facilitate property opportunities through real estate development, construction, and property transactions.",
    focus: [
      "Property development",
      "Construction opportunities",
      "Buying and selling",
    ],
    image: RealEstateImage,
    alt: "Modern residential property",
  },
];

const Services = () => (
  <>
    <Header />
    <main>
      <section
        className="relative flex min-h-[480px] items-center justify-center bg-cover bg-center px-4 py-20 text-center sm:px-6"
        style={{ backgroundImage: `url(${ImportExportImage})` }}
      >
        <div className="absolute inset-0 bg-slate-950/50" />
        <div className="relative z-10 max-w-4xl text-white">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-amber-200">
            What We Do
          </p>
          <h1 className="mb-5 font-serif text-4xl font-semibold sm:text-5xl md:text-6xl">
            Our Business Areas
          </h1>
          <p className="text-lg leading-relaxed text-white/90 sm:text-xl">
            Diverse commercial activities connected by quality, reliable
            partnerships, and sustainable opportunity.
          </p>
        </div>
      </section>

      <section className="bg-gradient-to-br from-slate-50 via-white to-emerald-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-4xl text-center">
            <h2 className="mb-5 font-serif text-3xl font-semibold text-slate-800 sm:text-4xl">
              Our Core Business Areas
            </h2>
            <p className="text-lg leading-relaxed text-slate-600">
              Panchashil Group works across agriculture and processing,
              import-export trade, product dealership and distribution, and
              retail, along with real estate. Our objective is to provide
              quality services and build reliable business partnerships.
            </p>
          </div>

          <div className="space-y-10">
            {businessAreas.map((area, index) => (
              <article
                key={area.title}
                className={`grid overflow-hidden rounded-3xl bg-white shadow-lg md:grid-cols-2 ${
                  index % 2 === 1 ? "md:[&>img]:order-2" : ""
                }`}
              >
                <img
                  src={area.image}
                  alt={area.alt}
                  className="h-72 w-full object-cover md:h-full md:min-h-80"
                />
                <div className="p-7 sm:p-10">
                  <p className="mb-3 font-semibold tracking-widest text-amber-600">
                    {area.number}
                  </p>
                  <h3 className="mb-4 font-serif text-2xl font-semibold text-slate-800 sm:text-3xl">
                    {area.title}
                  </h3>
                  <p className="mb-6 leading-relaxed text-slate-600">
                    {area.description}
                  </p>
                  <ul className="space-y-2">
                    {area.focus.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-slate-700"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-600"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-emerald-900 px-4 py-16 text-center text-white sm:px-6 lg:px-8">
        <h2 className="mb-4 font-serif text-3xl font-semibold">
          Let’s discuss a business opportunity
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-white/80">
          Talk to us about agricultural products, import and export, dealership,
          retail, or real estate opportunities.
        </p>
        <Link
          to="/contact"
          className="inline-flex rounded-full bg-amber-400 px-8 py-3 font-semibold text-slate-950 transition hover:bg-amber-300"
        >
          Contact Panchashil
        </Link>
      </section>
    </main>
    <Footer />
  </>
);

export default Services;
