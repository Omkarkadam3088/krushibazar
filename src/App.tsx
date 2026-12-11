
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import BrandLogo from './components/BrandLogo'
import Reveal from './components/Reveal'

type Language = 'en' | 'mr'

const translations = {
  en: {
    nav: ['Home', 'Features', 'About Us', 'Contact'],
    login: 'Login',
    start: 'Get Started',

    badge: 'Empowering Indian Agriculture',
    heading: 'Connecting Farmers & Markets Directly.',
    description:
      'A smarter agricultural marketplace connecting farmers directly with buyers through transparent pricing, market insights and intelligent recommendations.',

    explore: 'Explore Platform',
    discover: 'Discover Features',

    stats: [
      ['Direct', 'Buyer Connection'],
      ['Smart', 'Market Insights'],
      ['Fair', 'Price Discovery'],
    ],

    marketplace: 'Agriculture Marketplace',
    farmMarket: 'Farm to Market',
    farmers: 'Farmers',
    buyers: 'Buyers',
    listProduce: 'List your produce',
    discoverProducts: 'Discover products',

    vision: 'Our Vision',
    visionText: 'Fair Trade. Better Future.',

    featureLabel: 'What We Offer',
    featureTitle: 'Everything Agriculture Needs',
    featureDescription:
      'Technology-driven solutions to make agricultural trading simpler, smarter and more transparent.',

    features: [
      {
        title: 'Live Market Prices',
        description:
          'Access market prices and compare rates before selling your crops.',
        icon: '📊',
      },
      {
        title: 'Direct Buyer Connection',
        description:
          'Connect directly with buyers and bulk purchasers.',
        icon: '🤝',
      },
      {
        title: 'AI Demand Forecasting',
        description:
          'Understand market demand using historical and market data.',
        icon: '🤖',
      },
      {
        title: 'Smart Logistics',
        description:
          'Find suitable transportation and improve delivery planning.',
        icon: '🚚',
      },
    ],

    mission: 'Our Mission',
    missionTitle: 'Better Opportunities for Every Farmer.',
    missionDescription:
      'KrushiBazar aims to reduce dependence on intermediaries, improve price transparency and help farmers discover suitable buyers and better market opportunities.',

    contact: 'Connecting Farmers. Empowering Agriculture.',
    footer: 'All rights reserved.',
  },

  mr: {
    nav: ['मुख्यपृष्ठ', 'वैशिष्ट्ये', 'आमच्याबद्दल', 'संपर्क'],
    login: 'लॉगिन',
    start: 'सुरू करा',

    badge: 'भारतीय शेतीला सक्षम बनवत आहोत',
    heading: 'शेतकरी आणि बाजारपेठ यांना थेट जोडणारे व्यासपीठ.',
    description:
      'पारदर्शक दर, बाजारपेठेची माहिती आणि स्मार्ट शिफारसींद्वारे शेतकरी आणि खरेदीदारांना जोडणारे आधुनिक व्यासपीठ.',

    explore: 'प्लॅटफॉर्म पहा',
    discover: 'वैशिष्ट्ये पहा',

    stats: [
      ['थेट', 'खरेदीदार संपर्क'],
      ['स्मार्ट', 'बाजार माहिती'],
      ['योग्य', 'भाव शोध'],
    ],

    marketplace: 'कृषी बाजारपेठ',
    farmMarket: 'शेतापासून बाजारपेठेपर्यंत',
    farmers: 'शेतकरी',
    buyers: 'खरेदीदार',
    listProduce: 'शेतमाल नोंदवा',
    discoverProducts: 'उत्पादने शोधा',

    vision: 'आमचे ध्येय',
    visionText: 'योग्य व्यापार. उज्ज्वल भविष्य.',

    featureLabel: 'आमची वैशिष्ट्ये',
    featureTitle: 'शेतीसाठी आवश्यक सुविधा',
    featureDescription:
      'शेतीमधील व्यवहार अधिक सोपे, स्मार्ट आणि पारदर्शक बनवण्यासाठी तंत्रज्ञानाधारित उपाय.',

    features: [
      {
        title: 'थेट बाजारभाव',
        description:
          'शेतमाल विकण्यापूर्वी बाजारभाव पाहा आणि तुलना करा.',
        icon: '📊',
      },
      {
        title: 'थेट खरेदीदार संपर्क',
        description:
          'खरेदीदार आणि मोठ्या व्यापाऱ्यांशी थेट संपर्क साधा.',
        icon: '🤝',
      },
      {
        title: 'AI मागणी अंदाज',
        description:
          'बाजारातील माहिती आणि मागील आकडेवारीवरून मागणी समजून घ्या.',
        icon: '🤖',
      },
      {
        title: 'स्मार्ट वाहतूक',
        description:
          'योग्य वाहतूक पर्याय शोधा आणि वितरणाचे नियोजन करा.',
        icon: '🚚',
      },
    ],

    mission: 'आमचे ध्येय',
    missionTitle: 'प्रत्येक शेतकऱ्यासाठी उत्तम संधी.',
    missionDescription:
      'मध्यस्थांवरील अवलंबित्व कमी करणे, बाजारभावात पारदर्शकता आणणे आणि शेतकऱ्यांना योग्य खरेदीदार व चांगल्या बाजारपेठेच्या संधी उपलब्ध करून देणे हे KrushiBazar चे ध्येय आहे.',

    contact: 'शेतकऱ्यांना जोडणारे. शेतीला सक्षम बनवणारे.',
    footer: 'सर्व हक्क राखीव.',
  },
}

const sectionLinks = ['#home', '#features', '#about', '#contact']

function App() {
  const [language, setLanguage] = useState<Language>('en')
  const [menuOpen, setMenuOpen] = useState(false)

  const t = translations[language]

  const toggleLanguage = () => {
    setLanguage((current) => current === 'en' ? 'mr' : 'en')
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8faf7] text-[#183b2a]">

      {/* =========================
          NAVIGATION BAR
      ========================== */}

      <header className="sticky top-0 z-50 border-b border-green-100 bg-white/90 backdrop-blur-xl">

        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <a href="#home" aria-label="KrushiBazar home">
            <BrandLogo />
          </a>

          {/* Desktop Navigation */}

          <div className="hidden items-center gap-8 text-sm font-semibold md:flex">

            {t.nav.map((item, index) => (
              <a
                key={item}
                href={sectionLinks[index]}
                className="transition-colors duration-300 hover:text-green-600"
              >
                {item}
              </a>
            ))}

          </div>

          {/* Desktop Actions */}

          <div className="hidden items-center gap-3 md:flex">

            <button
              onClick={toggleLanguage}
              className="rounded-lg border border-green-200 px-4 py-2 text-sm font-bold text-green-800 transition hover:bg-green-50"
            >
              {language === 'en' ? 'मराठी' : 'English'}
            </button>

            <button className="rounded-lg px-4 py-2 font-semibold text-green-800 transition hover:bg-green-50">
              {t.login}
            </button>

            <a
              href="#features"
              className="kb-button rounded-lg bg-green-800 px-5 py-3 font-semibold text-white shadow-md hover:bg-green-900"
            >
              {t.start}
            </a>

          </div>

          {/* Mobile Menu Button */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-green-200 px-3 py-2 text-xl md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? '✕' : '☰'}
          </button>

        </nav>

        {/* Mobile Navigation */}

        <AnimatePresence>

          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-5 overflow-hidden border-t border-green-100 bg-white px-6 py-5 md:hidden"
            >

              {t.nav.map((item, index) => (
                <a
                  key={item}
                  href={sectionLinks[index]}
                  onClick={closeMenu}
                  className="font-semibold hover:text-green-700"
                >
                  {item}
                </a>
              ))}

              <button
                onClick={() => {
                  toggleLanguage()
                  closeMenu()
                }}
                className="rounded-lg border border-green-200 px-4 py-3 font-semibold text-green-800"
              >
                {language === 'en' ? 'मराठी' : 'English'}
              </button>

              <a
                href="#features"
                onClick={closeMenu}
                className="rounded-lg bg-green-800 px-5 py-3 text-center font-semibold text-white"
              >
                {t.start}
              </a>

            </motion.div>
          )}

        </AnimatePresence>

      </header>


      {/* =========================
          HERO SECTION
      ========================== */}

      <section
        id="home"
        className="kb-hero relative px-6 py-20 md:py-28"
      >

        {/* Animated Background Orbs */}

        <div className="kb-orb kb-orb--green left-[-100px] top-20" />
        <div className="kb-orb kb-orb--gold right-[-80px] bottom-10" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">

          {/* Hero Content */}

          <div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-800"
            >
              🌱 {t.badge}
            </motion.div>

            <AnimatePresence mode="wait">

              <motion.h1
                key={`heading-${language}`}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5 }}
                className="text-5xl font-extrabold leading-tight tracking-tight md:text-6xl"
              >

                {language === 'en' ? (
                  <>
                    Connecting

                    <span className="kb-gold-text block text-green-700">
                      Farmers &
                    </span>

                    Markets Directly.
                  </>
                ) : (
                  t.heading
                )}

              </motion.h1>

            </AnimatePresence>

            <motion.p
              key={`description-${language}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-7 max-w-xl text-lg leading-8 text-gray-600"
            >
              {t.description}
            </motion.p>

            {/* Hero Buttons */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-9 flex flex-wrap gap-4"
            >

              <a
                href="#features"
                className="kb-button rounded-xl bg-green-800 px-7 py-4 font-bold text-white shadow-lg hover:bg-green-900"
              >
                {t.explore} →
              </a>

              <a
                href="#features"
                className="rounded-xl border border-green-200 bg-white px-7 py-4 font-bold text-green-800 transition hover:bg-green-50"
              >
                {t.discover}
              </a>

            </motion.div>

            {/* Hero Statistics */}

            <Reveal>

              <div className="mt-12 flex flex-wrap gap-8 border-t border-green-100 pt-8">

                {t.stats.map(([heading, description]) => (

                  <div key={description}>

                    <h3 className="text-2xl font-extrabold text-green-800">
                      {heading}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {description}
                    </p>

                  </div>

                ))}

              </div>

            </Reveal>

          </div>


          {/* =========================
              MARKETPLACE ILLUSTRATION
          ========================== */}

          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative flex min-h-[420px] items-center justify-center rounded-[2rem] bg-gradient-to-br from-green-100 via-emerald-50 to-yellow-100 p-8"
          >

            <div className="absolute left-8 top-8 h-24 w-24 rounded-full bg-yellow-300/40 blur-2xl" />

            <div className="absolute bottom-8 right-8 h-32 w-32 rounded-full bg-green-400/40 blur-2xl" />

            {/* Floating Marketplace Card */}

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative w-full max-w-md rounded-3xl border border-white/80 bg-white/90 p-7 shadow-2xl backdrop-blur"
            >

              <div className="mb-6 flex items-center justify-between">

                <div>

                  <p className="text-sm font-semibold text-gray-500">
                    {t.marketplace}
                  </p>

                  <h2 className="mt-1 text-2xl font-extrabold">
                    {t.farmMarket}
                  </h2>

                </div>

                <BrandLogo compact />

              </div>


              {/* Farmer and Buyer Cards */}

              <div className="grid grid-cols-2 gap-4">

                <motion.div
                  whileHover={{ scale: 1.06, y: -4 }}
                  className="kb-hover-card rounded-2xl bg-green-50 p-5"
                >

                  <span className="text-3xl">👨‍🌾</span>

                  <h3 className="mt-3 font-bold">
                    {t.farmers}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {t.listProduce}
                  </p>

                </motion.div>


                <motion.div
                  whileHover={{ scale: 1.06, y: -4 }}
                  className="kb-hover-card rounded-2xl bg-yellow-50 p-5"
                >

                  <span className="text-3xl">🏪</span>

                  <h3 className="mt-3 font-bold">
                    {t.buyers}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {t.discoverProducts}
                  </p>

                </motion.div>

              </div>


              {/* Vision Card */}

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="mt-5 rounded-2xl bg-green-800 p-5 text-white"
              >

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm text-green-100">
                      {t.vision}
                    </p>

                    <h3 className="mt-1 text-xl font-bold">
                      {t.visionText}
                    </h3>

                  </div>

                  <span className="text-4xl">🌱</span>

                </div>

              </motion.div>

            </motion.div>

          </motion.div>

        </div>

      </section>


      {/* =========================
          FEATURES SECTION
      ========================== */}

      <section
        id="features"
        className="bg-white px-6 py-24"
      >

        <div className="mx-auto max-w-7xl">

          <Reveal className="mx-auto mb-14 max-w-2xl text-center">

            <p className="font-bold uppercase tracking-widest text-green-700">
              {t.featureLabel}
            </p>

            <h2 className="mt-4 text-4xl font-extrabold">
              {t.featureTitle}
            </h2>

            <p className="mt-5 leading-7 text-gray-500">
              {t.featureDescription}
            </p>

          </Reveal>


          {/* Feature Cards */}

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {t.features.map((feature, index) => (

              <Reveal key={feature.title} delay={index * 0.1}>

                <motion.article
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="kb-hover-card h-full rounded-2xl border border-gray-100 bg-[#f9fbf8] p-7 shadow-sm"
                >

                  <div className="flex items-center justify-between">

                    <span className="text-4xl">
                      {feature.icon}
                    </span>

                    <span className="text-sm font-bold text-green-700">
                      0{index + 1}
                    </span>

                  </div>

                  <h3 className="mt-7 text-xl font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {feature.description}
                  </p>

                </motion.article>

              </Reveal>

            ))}

          </div>

        </div>

      </section>


      {/* =========================
          ABOUT US SECTION
      ========================== */}

      <section
        id="about"
        className="px-6 py-24"
      >

        <Reveal className="mx-auto max-w-7xl">

          <div className="grid items-center gap-10 rounded-3xl bg-[#123d2c] p-9 text-white md:grid-cols-2 md:p-16">

            <div>

              <p className="font-bold uppercase tracking-widest text-yellow-400">
                {t.mission}
              </p>

              <h2 className="mt-5 text-4xl font-extrabold leading-tight">
                {t.missionTitle}
              </h2>

            </div>

            <p className="text-lg leading-8 text-green-100">
              {t.missionDescription}
            </p>

          </div>

        </Reveal>

      </section>


      {/* =========================
          FOOTER
      ========================== */}

      <footer
        id="contact"
        className="border-t border-green-100 bg-white px-6 py-10"
      >

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">

          <div>

            <BrandLogo />

            <p className="mt-3 text-sm text-gray-500">
              {t.contact}
            </p>

          </div>

          <p className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} KrushiBazar. {t.footer}
          </p>

        </div>

      </footer>

    </main>
  )
}

export default App
