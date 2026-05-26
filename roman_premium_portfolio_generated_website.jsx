export default function RomanPremiumPortfolio() {
  const services = [
    {
      title: 'Bookkeeping',
      items: [
        'Journalizing Transactions',
        'Preparing Trial Balance',
        'Financial Reports',
        'Posting Transactions',
        'Bank Reconciliation',
        'Categorizing Transactions',
      ],
    },
    {
      title: 'Graphic Design',
      items: [
        'Event Posters',
        'Typography Design',
        'Youth Creatives',
        'Social Media Graphics',
      ],
    },
    {
      title: 'Social Media & Admin Support',
      items: [
        'Social Media Management',
        'Content Planning',
        'Customer Service',
        'Administrative Tasks',
        'Audience Engagement',
      ],
    },
  ]

  const portfolio = [
    {
      title: 'Church Event Posters',
      category: 'Ministry Creative',
    },
    {
      title: 'Youth Event Posters',
      category: 'Event Graphics',
    },
    {
      title: 'Typography Projects',
      category: 'Typography Design',
    },
    {
      title: 'Bookkeeping Certificates',
      category: 'Professional Credentials',
    },
    {
      title: 'Brand Promotion Posters',
      category: 'Marketing Design',
    },
    {
      title: 'Social Media Campaigns',
      category: 'Digital Marketing',
    },
  ]

  return (
    <div className="min-h-screen bg-black text-[#F9F9F9] overflow-hidden font-['Poppins'] selection:bg-[#E85002] selection:text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Poppins:wght@300;400;500;600;700;800&display=swap');

        body {
          font-family: 'Poppins', sans-serif;
          background: #000000;
        }

        .font-anton {
          font-family: 'Anton', sans-serif;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }
      `}</style>
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#E85002]/20 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#F16001]/10 blur-3xl rounded-full" />

        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <header className="sticky top-0 z-50 border-b border-[#222] backdrop-blur-xl bg-black/70">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="font-['Anton'] text-3xl uppercase tracking-wide">
              Manllie<span className="text-[#E85002]">.com</span>
            </h1>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm text-[#B3B3B3]">
            <a href="#about" className="hover:text-[#E85002] transition">About</a>
            <a href="#services" className="hover:text-[#E85002] transition">Services</a>
            <a href="#portfolio" className="hover:text-[#E85002] transition">Portfolio</a>
            <a href="#contact" className="hover:text-[#E85002] transition">Contact</a>
          </nav>
        </div>
      </header>

      <section className="relative max-w-7xl mx-auto px-6 pt-28 pb-28">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#E85002]/30 bg-[#E85002]/10 text-sm mb-8 text-white">
              Creative Professional • Certified Bookkeeper • Designer
            </div>

            <h1 className="font-['Anton'] text-6xl lg:text-8xl uppercase leading-[0.92] tracking-wide mb-8">
              Rollie
              <span className="block text-[#E85002]">Manigao</span>
            </h1>

            <p className="text-[#B3B3B3] text-lg leading-relaxed max-w-xl mb-10">
              Helping ministries, businesses, and organizations grow through premium creative design, social media strategy, and reliable bookkeeping solutions.
            </p>

            <div className="flex flex-wrap gap-5">
              <a
                href="#portfolio"
                className="px-8 py-4 rounded-2xl bg-[#E85002] text-white font-semibold hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(232,80,2,0.35)]"
              >
                Explore Portfolio
              </a>

              <a
                href="#contact"
                className="px-8 py-4 rounded-2xl border border-[#555] hover:border-[#E85002] hover:text-[#E85002] transition-all duration-300"
              >
                Work With Me
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[3rem] border border-[#2A2A2A] bg-[#111111]/80 backdrop-blur-2xl p-10 shadow-2xl">
              <div className="space-y-6">
                <div className="rounded-3xl bg-gradient-to-br from-[#E85002]/20 to-black border border-[#E85002]/20 p-7">
                  <p className="uppercase tracking-[0.2em] text-[#F16001] text-xs mb-3">
                    Current Position
                  </p>

                  <h3 className="font-['Anton'] text-3xl uppercase leading-tight tracking-wide">
                    Graphic Design Department Head
                  </h3>

                  <p className="mt-3 text-[#F16001] font-medium">
                    Lifegiver Batasan
                  </p>
                </div>

                <div className="rounded-3xl bg-gradient-to-br from-[#C10801]/20 to-black border border-[#C10801]/20 p-7">
                  <p className="uppercase tracking-[0.2em] text-[#F16001] text-xs mb-3">
                    Professional Credential
                  </p>

                  <h3 className="font-['Anton'] text-3xl uppercase leading-tight tracking-wide">
                    Certified Bookkeeper
                  </h3>

                  <p className="mt-3 text-[#F16001] font-medium">
                    TESDA Financial Certifications • Freelance Academy - Virtual Assistant
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-[#2A2A2A] bg-[#1A1A1A] p-5">
                    <p className="font-['Anton'] text-4xl text-[#E85002]">3+</p>
                    <p className="mt-2 text-sm text-[#B3B3B3]">Years Social Media Experience</p>
                  </div>

                  <div className="rounded-2xl border border-[#2A2A2A] bg-[#1A1A1A] p-5">
                    <p className="font-['Anton'] text-4xl text-[#E85002]">6+</p>
                    <p className="mt-2 text-sm text-[#B3B3B3]">Financial Trainings Completed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <p className="uppercase tracking-[0.25em] text-[#E85002] text-sm mb-5">
              About Me
            </p>

            <h2 className="font-['Anton'] text-5xl uppercase tracking-wide leading-tight">
              Creative Strategy Meets Financial Excellence
            </h2>
          </div>

          <div>
            <p className="text-[#B3B3B3] text-lg leading-relaxed mb-6">
              I create modern and youth-centered graphic designs for churches, organizations, and brands using bold visuals, typography, and engaging layouts.
            </p>

            <p className="text-[#B3B3B3] text-lg leading-relaxed mb-6">
              I provide organized bookkeeping support including journalizing transactions, preparing financial reports, bank reconciliation, and transaction categorization.
            </p>

            <p className="text-[#777] text-lg leading-relaxed">
              I manage social media pages through content planning, audience engagement, and creative direction to help brands strengthen their online presence.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="py-24 border-y border-[#222] bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.25em] text-[#E85002] text-sm mb-4">
              Services
            </p>

            <h2 className="font-['Anton'] text-5xl uppercase tracking-wide">
              What I Offer
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group rounded-[2.5rem] border border-[#2A2A2A] bg-[#111111]/90 p-8 hover:border-[#E85002]/50 hover:-translate-y-2 transition-all duration-300"
              >
                <h3 className="font-['Anton'] text-3xl uppercase tracking-wide text-[#E85002] mb-8">
                  {service.title}
                </h3>

                <div className="space-y-4 text-[#B3B3B3]">
                  {service.items.map((item, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <span className="text-[#E85002]">✦</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="portfolio" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.25em] text-[#E85002] text-sm mb-4">
            Portfolio
          </p>

          <h2 className="font-['Anton'] text-5xl uppercase tracking-wide mb-6">
            Featured Creative Projects
          </h2>

          <p className="text-[#B3B3B3] max-w-2xl mx-auto text-lg">
            A collection of ministry creatives, typography projects, event campaigns, and professional achievements.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolio.map((item, index) => (
            <div
              key={index}
              className="group rounded-[2rem] overflow-hidden border border-[#2A2A2A] bg-[#111111]/90 hover:-translate-y-3 transition-all duration-300"
            >
              <div className="h-64 relative overflow-hidden bg-gradient-to-br from-[#E85002]/20 via-[#111111] to-[#C10801]/20 flex items-center justify-center">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:24px_24px] opacity-20" />

                <h3 className="relative z-10 font-['Anton'] text-2xl uppercase tracking-wide text-center px-6 group-hover:scale-105 transition-all duration-300">
                  {item.title}
                </h3>
              </div>

              <div className="p-6">
                <p className="text-[#E85002] text-sm uppercase tracking-[0.2em] mb-3">
                  {item.category}
                </p>

                <p className="text-[#777] text-sm leading-relaxed">
                  High-impact creative direction inspired by modern ministry posters, textured typography, ripped paper aesthetics, and youth-centered visuals.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="max-w-5xl mx-auto px-6 pb-24">
        <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#E85002] via-[#F16001] to-[#C10801] p-14 text-white shadow-[0_0_80px_rgba(232,80,2,0.25)]">
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] bg-[size:30px_30px]" />

          <div className="relative z-10 text-center">
            <p className="uppercase tracking-[0.25em] text-sm font-bold mb-5">
              Let's Build Something Great
            </p>

            <h2 className="font-['Anton'] text-5xl uppercase tracking-wide mb-8">
              Ready To Work Together?
            </h2>

            <p className="max-w-2xl mx-auto text-lg mb-10 text-white/90">
              Available for bookkeeping services, branding, event creatives, social media management, and creative collaborations.
            </p>

            <div className="flex flex-wrap justify-center gap-5">
              <div className="bg-white/10 backdrop-blur-xl border border-white/10 px-6 py-4 rounded-2xl font-semibold">
                Email: manigao.rollie.labrador@gmail.com
              </div>

              <div className="bg-white/10 backdrop-blur-xl border border-white/10 px-6 py-4 rounded-2xl font-semibold">
                Phone: 0968-434-3778
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#222] py-8 text-center text-[#777] text-sm">
        © 2026 Roman.com — Designed & Developed for Rollie Manigao
      </footer>
    </div>
  )
}
