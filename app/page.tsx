import Image from "next/image";
import Link from "next/link";

const aims = [
  {
    icon: "🏠",
    title: "Safe & Caring Environment",
    description:
      "A welcoming and secure home environment where children feel safe, loved, and supported. Children's health, safety, and wellbeing are always our top priority.",
    borderColor: "border-tgl-blue",
    iconBg: "bg-tgl-blue-light",
  },
  {
    icon: "🌱",
    title: "Learning & Development",
    description:
      "Supporting each child's physical, emotional, social, and intellectual development through play, learning activities, and positive experiences.",
    borderColor: "border-tgl-teal",
    iconBg: "bg-tgl-teal-light",
  },
  {
    icon: "🤝",
    title: "Partnership with Families",
    description:
      "Building strong, open relationships with parents and carers through regular communication, trust, and mutual respect.",
    borderColor: "border-tgl-yellow",
    iconBg: "bg-tgl-yellow-light",
  },
  {
    icon: "🌈",
    title: "Inclusive & Equal Opportunities",
    description:
      "Treating every child fairly regardless of their background, culture, religion, ability, or needs — ensuring all children feel included and respected.",
    borderColor: "border-tgl-blue",
    iconBg: "bg-tgl-blue-light",
  },
  {
    icon: "⭐",
    title: "Wellbeing & Happiness",
    description:
      "Ensuring children feel valued, listened to, and supported in making choices, building friendships, and developing confidence in a positive environment.",
    borderColor: "border-tgl-teal",
    iconBg: "bg-tgl-teal-light",
  },
];

const careItems = [
  "A safe and clean home environment",
  "Age-appropriate play and learning activities",
  "Outdoor play and physical activities",
  "Healthy meals and snacks",
  "Daily routines that support children's wellbeing",
  "Positive behaviour support",
  "Individual care plans for each child",
  "Regular communication with parents",
  "Continuous professional development and training",
];

const welcomeItems = [
  { icon: "👶", label: "Children from birth to 16 years" },
  { icon: "💼", label: "Working parents" },
  { icon: "🎓", label: "Parents in education or training" },
  { icon: "🏘️", label: "Local families needing childcare support" },
  { icon: "☀️", label: "Families needing after-school or holiday care" },
];

const commitments = [
  "Children are treated with dignity and respect",
  "Children feel safe and protected at all times",
  "Children are supported to learn and grow",
  "Children's views and choices are listened to",
  "Parents are involved in their child's care",
  "The environment is clean, safe, and welcoming",
  "Continuous improvement and quality care is maintained",
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-full">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <Image
            src="/tgllogo.png"
            alt="TGL Childcare Services"
            width={72}
            height={72}
            className="object-contain"
          />
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-gray-600">
            <a href="#about" className="hover:text-tgl-teal transition-colors">
              About
            </a>
            <a href="#aims" className="hover:text-tgl-teal transition-colors">
              Our Aims
            </a>
            <a href="#services" className="hover:text-tgl-teal transition-colors">
              Services
            </a>
            <a href="#welcome" className="hover:text-tgl-teal transition-colors">
              Who We Welcome
            </a>
          </div>
          <Link
            href="/book"
            className="bg-tgl-teal text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-tgl-dark transition-colors shadow-sm"
          >
            Book an Appointment
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-tgl-blue-light via-white to-tgl-teal-light py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 bg-tgl-teal/10 text-tgl-dark text-sm font-bold px-4 py-2 rounded-full w-fit">
              🌟 Scottish Childminding Association Registered
            </div>
            <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
              Where Every Child{" "}
              <span className="text-tgl-teal">Thrives</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              TGL Childcare Services provides a safe, caring, and nurturing
              home-based childminding service — supporting children&apos;s growth
              while giving families the reliable, high-quality care they deserve.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link
                href="/book"
                className="bg-tgl-teal text-white px-8 py-4 rounded-full font-bold text-base hover:bg-tgl-dark transition-colors shadow-md"
              >
                Book an Appointment
              </Link>
              <a
                href="#about"
                className="border-2 border-tgl-teal text-tgl-teal px-8 py-4 rounded-full font-bold text-base hover:bg-tgl-teal hover:text-white transition-colors"
              >
                Learn More
              </a>
            </div>
          </div>

          <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-lg">
            <Image
              src="/hero.png"
              alt="Children playing happily at TGL Childcare Services"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="bg-tgl-teal py-8 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          {[
            { number: "5★", label: "Care Standards" },
            { number: "100%", label: "Registered & Insured" },
            { number: "SCMA", label: "Approved Member" },
            { number: "24hr", label: "Parent Communication" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="text-3xl font-extrabold">{stat.number}</span>
              <span className="text-sm font-semibold text-white/80">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative h-[380px] rounded-3xl overflow-hidden shadow-lg order-2 md:order-1">
            <Image
              src="/secondimg.png"
              alt="Childminder doing crafts with children"
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-6 order-1 md:order-2">
            <div className="w-12 h-1 bg-tgl-teal rounded-full" />
            <h2 className="text-4xl font-extrabold text-gray-900">
              About TGL Childcare Services
            </h2>
            <p className="text-gray-600 leading-relaxed">
              TGL Childcare Services aims to provide a safe, caring, and nurturing
              childminding service where children feel happy, respected, and valued.
              Our service supports children&apos;s learning, development, and wellbeing
              in a warm home environment.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We follow the guidance and best practices set by the{" "}
              <strong className="text-tgl-dark">
                Scottish Childminding Association
              </strong>{" "}
              and the{" "}
              <strong className="text-tgl-dark">Care Inspectorate</strong> to
              ensure high standards of care, safety, and professionalism at all
              times.
            </p>
            <Link
              href="/book"
              className="inline-flex items-center gap-2 text-tgl-teal font-bold hover:gap-4 transition-all w-fit"
            >
              Book your first appointment →
            </Link>
          </div>
        </div>
      </section>

      {/* Our Aims */}
      <section id="aims" className="py-20 px-6 bg-tgl-teal-light">
        <div className="max-w-6xl mx-auto flex flex-col gap-12">
          <div className="text-center flex flex-col gap-4">
            <div className="w-12 h-1 bg-tgl-teal rounded-full mx-auto" />
            <h2 className="text-4xl font-extrabold text-gray-900">Our Aims</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Everything we do is guided by five core commitments to the children
              and families in our care.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {aims.map((aim) => (
              <div
                key={aim.title}
                className={`bg-white rounded-2xl p-6 flex flex-col gap-4 shadow-sm border-t-4 ${aim.borderColor}`}
              >
                <div
                  className={`w-14 h-14 ${aim.iconBg} rounded-2xl flex items-center justify-center text-2xl`}
                >
                  {aim.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900">{aim.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {aim.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Care */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-8">
            <div>
              <div className="w-12 h-1 bg-tgl-yellow rounded-full mb-4" />
              <h2 className="text-4xl font-extrabold text-gray-900 mb-3">
                How We Provide Care
              </h2>
              <p className="text-gray-600">
                Every day at TGL is carefully structured to nurture, support, and
                inspire the children in our care.
              </p>
            </div>
            <ul className="flex flex-col gap-3">
              {careItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-tgl-teal rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-gray-700 font-semibold">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative h-[480px] rounded-3xl overflow-hidden shadow-lg">
            <Image
              src="/thirdimg.png"
              alt="Children playing outdoors"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Who We Welcome */}
      <section id="welcome" className="py-20 px-6 bg-tgl-yellow-light">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative h-[360px] rounded-3xl overflow-hidden shadow-lg">
            <Image
              src="/fourthimage.png"
              alt="Diverse families welcomed at TGL Childcare Services"
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-8">
            <div>
              <div className="w-12 h-1 bg-tgl-yellow rounded-full mb-4" />
              <h2 className="text-4xl font-extrabold text-gray-900 mb-3">
                Who We Welcome
              </h2>
              <p className="text-gray-600">
                TGL Childcare Services is open to all families. We provide
                inclusive care that meets each child&apos;s individual needs.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {welcomeItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-bold text-gray-800">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="py-20 px-6 bg-tgl-dark text-white">
        <div className="max-w-6xl mx-auto flex flex-col gap-12">
          <div className="text-center flex flex-col gap-4">
            <div className="w-12 h-1 bg-tgl-yellow rounded-full mx-auto" />
            <h2 className="text-4xl font-extrabold">Our Commitment to You</h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              We follow the Health and Social Care Standards, ensuring every child
              receives the highest quality of care.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {commitments.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 bg-white/10 rounded-xl p-4"
              >
                <div className="w-6 h-6 bg-tgl-yellow rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg
                    className="w-3 h-3 text-tgl-dark"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <span className="font-semibold text-white/90">{item}</span>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/book"
              className="inline-block bg-tgl-yellow text-tgl-dark px-10 py-4 rounded-full font-extrabold text-base hover:bg-yellow-300 transition-colors shadow-lg"
            >
              Book an Appointment Today
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <Image
              src="/tgllogo.png"
              alt="TGL Childcare Services"
              width={80}
              height={80}
              className="object-contain"
            />
            <p className="text-sm text-gray-400">Where Every Child Thrives</p>
          </div>
          <div className="flex flex-col items-center gap-1 text-sm text-gray-400">
            <p>📧 hello@tglimited.co.uk</p>
            <p>📞 07799073513</p>
            <p>📍 Scotland, UK</p>
          </div>
          <div className="flex flex-col items-center gap-1 text-sm text-gray-400 text-center">
            <p>Registered with the Care Inspectorate</p>
            <p>SCMA Approved Member</p>
            <p className="text-xs mt-2">© {new Date().getFullYear()} TGL Childcare Services</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
