import { useState } from "react";
import Header from "../../components/common/header";
import Footer from "../../components/common/footer";
import { MapPin, Phone, Send } from "lucide-react";
import DistributionImage from "../../assets/distribution-photo.jpg";

const ContactPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log({ name, email, message });
  };

  return (
    <>
      <Header />
      <main>
        <section
          className="relative flex min-h-[480px] items-center justify-center bg-cover bg-center px-4 py-20 text-center sm:px-6"
          style={{ backgroundImage: `url(${DistributionImage})` }}
        >
          <div className="absolute inset-0 bg-slate-950/50" />
          <div className="relative z-10 max-w-4xl text-white">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-amber-200">
              Panchashil Group
            </p>
            <h1 className="mb-5 font-serif text-4xl font-semibold sm:text-5xl md:text-6xl">
              Let’s Do Business
            </h1>
            <p className="text-lg leading-relaxed text-white/90 sm:text-xl">
              Contact us about agricultural products, trade, dealership,
              distribution, or retail.
            </p>
          </div>
        </section>

        <section className="bg-gradient-to-br from-emerald-50 via-slate-50 to-amber-50 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
            <div className="rounded-3xl bg-white/90 p-7 shadow-lg sm:p-10">
              <h2 className="mb-3 font-serif text-3xl font-semibold text-slate-800">
                Send a Business Inquiry
              </h2>
              <p className="mb-8 leading-relaxed text-slate-600">
                Tell us what products or partnership opportunities you would
                like to discuss.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    How can we work together?
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Tell us about your inquiry"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-300"
                >
                  Send Inquiry <Send size={18} />
                </button>
              </form>
            </div>

            <div className="flex flex-col gap-6">
              <img
                src={DistributionImage}
                alt="Goods stored in a distribution warehouse"
                className="h-72 w-full rounded-3xl object-cover shadow-lg sm:h-80"
              />
              <div className="rounded-3xl bg-white p-7 shadow-lg sm:p-9">
                <h2 className="mb-6 font-serif text-2xl font-semibold text-slate-800">
                  Contact Information
                </h2>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <span className="rounded-full bg-emerald-100 p-3 text-emerald-800">
                      <MapPin size={22} />
                    </span>
                    <div>
                      <h3 className="font-semibold text-slate-800">Location</h3>
                      <p className="text-slate-600">Kathmandu, Nepal</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="rounded-full bg-amber-100 p-3 text-amber-800">
                      <Phone size={22} />
                    </span>
                    <div>
                      <h3 className="font-semibold text-slate-800">Phone</h3>
                      <a
                        href="tel:+9779851120853"
                        className="text-slate-600 hover:text-emerald-800"
                      >
                        +977 985-1120853
                      </a>
                    </div>
                  </div>
                </div>
                <p className="mt-7 border-t border-slate-100 pt-5 leading-relaxed text-slate-600">
                  We welcome inquiries about agricultural products, import and
                  export, product dealership, distribution, and retail
                  opportunities.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ContactPage;
