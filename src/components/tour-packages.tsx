import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { Clock, Train, ArrowRight, CalendarDays, MapPin, CheckCircle2 } from "lucide-react";

const categories = [
  { title: "One Day Packages", desc: "Quick getaways to Alappuzha, Munnar, Wayanad, Ooty, and more.", icon: Clock },
  { title: "Two Days Packages", desc: "Extended weekend trips covering multiple scenic destinations.", icon: CalendarDays },
  { title: "Three Days Packages", desc: "Multi-city tours across South India's finest heritage spots.", icon: MapPin },
  { title: "Four Days Packages", desc: "Deeper explorations for a complete immersive experience.", icon: MapPin },
  { title: "Five Days Packages", desc: "Extensive regional tours across states and varied landscapes.", icon: MapPin },
  { title: "Six Days Packages", desc: "Our most comprehensive itineraries for the ultimate vacation.", icon: MapPin },
  { title: "Train Packages", desc: "Specialized train routes covering major Indian hubs like Delhi, Goa, and Mumbai.", icon: Train },
];

const packageComparison = [
  { name: "Kerala Backwaters & Munnar", duration: "3–4 Days", highlights: "Tea gardens, Alappuzha houseboat, Kochi sightseeing", price: "From ₹12,999", idealFor: "Families & Honeymoons" },
  { name: "Goa Beach & Heritage", duration: "2–4 Days", highlights: "North & South Goa beaches, forts, private transfers", price: "From ₹8,999", idealFor: "Friends & College Groups" },
  { name: "Agra & Golden Triangle (Train)", duration: "4–6 Days", highlights: "Taj Mahal, Delhi landmarks, Jaipur forts", price: "From ₹9,499", idealFor: "Students & Families" },
  { name: "Manali & Himalayas", duration: "5–6 Days", highlights: "Solang Valley, Rohtang pass, Kullu sightseeing", price: "From ₹15,799", idealFor: "Adventure & Couples" },
  { name: "Dubai City Break", duration: "4–5 Days", highlights: "Burj Khalifa, Desert Safari, Marina Dhow Cruise, Visa", price: "From ₹39,999", idealFor: "Families & Corporates" },
  { name: "Maldives Island Escape", duration: "4–5 Days", highlights: "Beach or water villa stay, speedboat transfers, meals", price: "From ₹54,999", idealFor: "Honeymoons & Luxury" },
];

const bookingHighlights = [
  "Transparent per-person or group pricing with zero hidden charges",
  "Sanitized, chauffeur-driven tourist vehicles from Mannarkkad & Palakkad",
  "Handpicked hotels, resorts, and houseboats vetted for safety and hygiene",
  "Dedicated 24/7 travel support from departure until you return home",
];

export function TourPackages() {
  return (
    <section id="packages" className="py-12 sm:py-28 bg-card relative overflow-hidden reveal">
      {/* Background aesthetics */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gradient-brand opacity-10 rounded-full blur-[120px] translate-x-1/2" />
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px] translate-y-1/2" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 sm:mb-20 reveal-item">
          <div className="max-w-2xl">
            <p className="text-accent font-semibold tracking-widest text-xs uppercase mb-3">Itineraries Designed For You</p>
            <h2 className="font-display text-4xl sm:text-5xl text-foreground mb-6">
              Tour Packages &amp; <span className="text-gradient-brand">Destinations</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              From quick weekend escapes to immersive cultural journeys, explore our extensive range of domestic and train packages tailored to your schedule.
            </p>
          </div>
          <Link to="/packages-overview" className="btn-shine inline-flex items-center gap-2 bg-gradient-brand text-white px-6 py-3 rounded-full font-semibold hover:shadow-glow hover:scale-[1.02] active:scale-[0.98] transition-all shrink-0">
            Explore All Packages <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <div 
              key={cat.title}
              style={{ "--reveal-delay": `${i * 65}ms` } as CSSProperties}
              className="reveal-item card-lift group p-6 rounded-3xl bg-background border border-border hover:border-accent/40 shadow-soft hover:shadow-card flex flex-col h-full"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 text-accent flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
                <cat.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-xl mb-3 text-foreground">{cat.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-grow mb-6">{cat.desc}</p>
              
              <Link 
                to="/packages-overview"
                className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-glow transition-colors mt-auto"
              >
                View Routes <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
          
          {/* Custom Package Card */}
          <div
            style={{ "--reveal-delay": `${categories.length * 65}ms` } as CSSProperties}
            className="reveal-item card-lift group p-6 rounded-3xl bg-gradient-brand text-white shadow-glow flex flex-col h-full relative overflow-hidden"
          >
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
            <h3 className="font-display text-xl mb-3 relative z-10">Need a Custom Route?</h3>
            <p className="text-white/80 text-sm leading-relaxed flex-grow mb-6 relative z-10">
              We can tailor any itinerary to fit your exact preferences, duration, and budget.
            </p>
            <Link 
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold bg-white text-primary px-4 py-2 rounded-full w-fit hover:shadow-lg transition-all relative z-10"
            >
              Contact our experts <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Extractable Package Comparison Table + Inclusions List */}
        <div className="mt-16 sm:mt-20 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 rounded-3xl bg-background border border-border shadow-soft overflow-hidden reveal-left">
            <div className="p-6 sm:p-8 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl text-foreground">
                  Popular Tour Package Price Guide
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Compare starting rates and durations across our top domestic and international trips.
                </p>
              </div>
              <Link to="/contact" className="text-sm font-semibold text-accent hover:text-accent-glow inline-flex items-center gap-1 shrink-0">
                Get exact quote <ArrowRight size={14} />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-foreground">
                    <th scope="col" className="py-3.5 px-6 font-semibold">Package</th>
                    <th scope="col" className="py-3.5 px-4 font-semibold">Duration</th>
                    <th scope="col" className="py-3.5 px-4 font-semibold">Key Highlights</th>
                    <th scope="col" className="py-3.5 px-4 font-semibold">Starting Price</th>
                    <th scope="col" className="py-3.5 px-6 font-semibold">Best For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {packageComparison.map((row) => (
                    <tr key={row.name} className="hover:bg-muted/20 transition-colors">
                      <td className="py-4 px-6 font-medium text-foreground">{row.name}</td>
                      <td className="py-4 px-4 text-muted-foreground whitespace-nowrap">{row.duration}</td>
                      <td className="py-4 px-4 text-muted-foreground">{row.highlights}</td>
                      <td className="py-4 px-4 font-semibold text-accent whitespace-nowrap">{row.price}</td>
                      <td className="py-4 px-6 text-muted-foreground whitespace-nowrap">{row.idealFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-3xl bg-background border border-border shadow-soft p-6 sm:p-8 reveal-right">
            <h3 className="font-display text-2xl text-foreground mb-3">
              What&apos;s Included in Every Trip
            </h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Every Packlogue Holidays booking from Palakkad and Kerala includes complete end-to-end care:
            </p>
            <ul className="space-y-4">
              {bookingHighlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                  <CheckCircle2 size={18} className="text-accent shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-6 border-t border-border">
              <Link
                to="/packages-overview"
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-glow transition-colors"
              >
                Browse all 100+ routes <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
