
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { FormEvent } from 'react'
import BrandLogo from '../components/BrandLogo'

type Language = 'en' | 'mr'
type Role = 'farmer' | 'buyer'
type Mode = 'login' | 'register'

interface AuthPageProps {
  language: Language
  onBack: () => void
  initialMode: Mode
}

const content = {
  en: {
    back: 'Back to Home',
    welcome: 'Welcome to KrushiBazar',
    subtitle: 'Connecting Farmers & Markets Directly.',
    choose: 'Choose Your Account',
    farmer: 'Farmer',
    buyer: 'Buyer',
    farmerDesc: 'Sell your agricultural produce',
    buyerDesc: 'Discover and purchase products',
    login: 'Login',
    register: 'Create Account',
    name: 'Full Name',
    email: 'Email Address',
    phone: 'Mobile Number',
    password: 'Password',
    confirm: 'Confirm Password',
    loginTitle: 'Welcome Back!',
    registerTitle: 'Create Your Account',
    loginDesc: 'Login to continue to your marketplace.',
    registerDesc: 'Join KrushiBazar and explore new opportunities.',
    forgot: 'Forgot Password?',
    submitLogin: 'Login to Account',
    submitRegister: 'Create Account',
    noAccount: "Don't have an account?",
    haveAccount: 'Already have an account?',
    switchRegister: 'Register Now',
    switchLogin: 'Login Here',
    success: 'Your form is ready. Authentication will be connected with the backend later.',
    benefits: [
      'Transparent Market Prices',
      'Direct Buyer Connection',
      'Smart Market Insights'
    ],
    passwordMismatch: 'Passwords do not match.',
    passwordRecovery: 'Password recovery will be added during backend integration.',
    show: 'Show',
    hide: 'Hide',
  },
  mr: {
    back: 'मुख्यपृष्ठावर परत जा',
    welcome: 'KrushiBazar मध्ये स्वागत आहे',
    subtitle: 'शेतकरी आणि बाजारपेठ यांना थेट जोडणारे व्यासपीठ.',
    choose: 'तुमचे खाते निवडा',
    farmer: 'शेतकरी',
    buyer: 'खरेदीदार',
    farmerDesc: 'तुमचा शेतमाल विक्रीसाठी नोंदवा',
    buyerDesc: 'उत्पादने शोधा आणि खरेदी करा',
    login: 'लॉगिन',
    register: 'खाते तयार करा',
    name: 'पूर्ण नाव',
    email: 'ईमेल पत्ता',
    phone: 'मोबाईल नंबर',
    password: 'पासवर्ड',
    confirm: 'पासवर्ड पुन्हा टाका',
    loginTitle: 'पुन्हा स्वागत आहे!',
    registerTitle: 'तुमचे खाते तयार करा',
    loginDesc: 'बाजारपेठेत प्रवेश करण्यासाठी लॉगिन करा.',
    registerDesc: 'KrushiBazar मध्ये सहभागी व्हा.',
    forgot: 'पासवर्ड विसरलात?',
    submitLogin: 'लॉगिन करा',
    submitRegister: 'खाते तयार करा',
    noAccount: 'खाते नाही?',
    haveAccount: 'आधीपासून खाते आहे?',
    switchRegister: 'आता नोंदणी करा',
    switchLogin: 'लॉगिन करा',
    success: 'फॉर्म तयार आहे. पुढे बॅकएंडशी जोडणी केली जाईल.',
    benefits: [
      'पारदर्शक बाजारभाव',
      'थेट खरेदीदार संपर्क',
      'स्मार्ट बाजार माहिती'
    ],
    passwordMismatch: 'दोन्ही पासवर्ड जुळत नाहीत.',
    passwordRecovery: 'पासवर्ड रिकव्हरी बॅकएंड जोडताना उपलब्ध होईल.',
    show: 'दाखवा',
    hide: 'लपवा',
  },
}

export default function AuthPage({
  language,
  onBack,
  initialMode,
}: AuthPageProps) {
  const t = content[language]

  const [role, setRole] = useState<Role>('farmer')
  const [mode, setMode] = useState<Mode>(initialMode)
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = event.currentTarget
    const data = new FormData(form)

    const password = String(data.get('password') || '')
    const confirmPassword = String(data.get('confirmPassword') || '')

    if (mode === 'register' && password !== confirmPassword) {
      setMessage(t.passwordMismatch)
      return
    }

    setMessage(t.success)
  }

  const switchMode = (nextMode: Mode) => {
    setMode(nextMode)
    setMessage('')
    setShowPassword(false)
  }

  return (
    <main className="min-h-screen bg-[#f7faf6] text-[#183b2a]">

      {/* Header */}
      <header className="border-b border-green-100 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <BrandLogo />

          <button
            onClick={onBack}
            className="rounded-xl border border-green-200 px-4 py-2 text-sm font-semibold text-green-800 transition hover:bg-green-50"
          >
            ← {t.back}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <section className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-12 px-6 py-12 lg:grid-cols-2">

        {/* Left Information Panel */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="hidden lg:block"
        >
          <div className="inline-flex rounded-full border border-green-200 bg-green-50 px-5 py-2 text-sm font-semibold text-green-800">
            🌱 {t.welcome}
          </div>

          <h1 className="mt-8 text-5xl font-extrabold leading-tight">
            {language === 'en' ? (
              <>
                Grow Your Business With
                <span className="block text-green-700">
                  KrushiBazar.
                </span>
              </>
            ) : (
              'KrushiBazar सोबत तुमच्या व्यवसायाची प्रगती करा.'
            )}
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-500">
            {t.subtitle}
          </p>

          <div className="mt-10 space-y-5">
            {t.benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.15 }}
                className="flex items-center gap-4"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-xl text-green-800">
                  ✓
                </span>

                <span className="font-semibold">{benefit}</span>
              </motion.div>
            ))}
          </div>

          <div className="relative mt-12 overflow-hidden rounded-3xl bg-gradient-to-br from-green-900 to-green-700 p-8 text-white">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-yellow-400/20 blur-3xl" />

            <p className="relative text-sm text-green-100">
              Our Vision
            </p>

            <h2 className="relative mt-3 text-3xl font-extrabold">
              Fair Trade. Better Future.
            </h2>

            <p className="relative mt-3 text-green-100">
              Empowering farmers through technology and transparency.
            </p>
          </div>
        </motion.div>

        {/* Right Authentication Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto w-full max-w-xl rounded-3xl border border-green-100 bg-white p-6 shadow-xl shadow-green-900/5 sm:p-9"
        >

          <div className="text-center">
            <h2 className="text-3xl font-extrabold">
              {t.choose}
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              {t.subtitle}
            </p>
          </div>

          {/* Role Selection */}
          <div className="mt-8 grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => {
                setRole('farmer')
                setMessage('')
              }}
              className={`rounded-2xl border p-5 text-left transition-all duration-300 ${
                role === 'farmer'
                  ? 'border-green-700 bg-green-50 shadow-md'
                  : 'border-gray-200 hover:border-green-300'
              }`}
            >
              <span className="text-3xl">👨‍🌾</span>

              <h3 className="mt-3 font-bold">{t.farmer}</h3>

              <p className="mt-1 text-xs leading-5 text-gray-500">
                {t.farmerDesc}
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                setRole('buyer')
                setMessage('')
              }}
              className={`rounded-2xl border p-5 text-left transition-all duration-300 ${
                role === 'buyer'
                  ? 'border-yellow-500 bg-yellow-50 shadow-md'
                  : 'border-gray-200 hover:border-yellow-300'
              }`}
            >
              <span className="text-3xl">🏪</span>

              <h3 className="mt-3 font-bold">{t.buyer}</h3>

              <p className="mt-1 text-xs leading-5 text-gray-500">
                {t.buyerDesc}
              </p>
            </button>
          </div>

          {/* Login / Register Switch */}
          <div className="mt-8 grid grid-cols-2 rounded-xl bg-gray-100 p-1">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`rounded-lg py-3 text-sm font-bold transition ${
                mode === 'login'
                  ? 'bg-white text-green-800 shadow'
                  : 'text-gray-500'
              }`}
            >
              {t.login}
            </button>

            <button
              type="button"
              onClick={() => switchMode('register')}
              className={`rounded-lg py-3 text-sm font-bold transition ${
                mode === 'register'
                  ? 'bg-white text-green-800 shadow'
                  : 'text-gray-500'
              }`}
            >
              {t.register}
            </button>
          </div>

          {/* Authentication Form */}
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25 }}
            >
              <div className="mb-6 mt-7">
                <h3 className="text-2xl font-extrabold">
                  {mode === 'login' ? t.loginTitle : t.registerTitle}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {mode === 'login' ? t.loginDesc : t.registerDesc}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">

                {mode === 'register' && (
                  <>
                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        {t.name}
                      </label>

                      <input
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder={t.name}
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        {t.phone}
                      </label>

                      <input
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        pattern="[0-9]{10}"
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    {t.email}
                  </label>

                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="example@email.com"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    {t.password}
                  </label>

                  <div className="relative">
                    <input
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={8}
                      autoComplete={
                        mode === 'login'
                          ? 'current-password'
                          : 'new-password'
                      }
                      placeholder="Minimum 8 characters"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-20 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-green-800"
                    >
                      {showPassword ? t.hide : t.show}
                    </button>
                  </div>
                </div>

                {mode === 'register' && (
                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      {t.confirm}
                    </label>

                    <input
                      name="confirmPassword"
                      type="password"
                      required
                      minLength={8}
                      autoComplete="new-password"
                      placeholder={t.confirm}
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                    />
                  </div>
                )}

                {mode === 'login' && (
                  <div className="text-right">
                    <button
                      type="button"
                      onClick={() => setMessage(t.passwordRecovery)}
                      className="text-sm font-semibold text-green-800 hover:underline"
                    >
                      {t.forgot}
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  className="kb-button w-full rounded-xl bg-green-800 py-4 font-bold !text-white shadow-lg transition hover:bg-green-900"
                >
                  {mode === 'login' ? t.submitLogin : t.submitRegister}
                  →
                </button>

                {message && (
                  <p
                    role="status"
                    className="rounded-xl bg-green-50 p-3 text-center text-sm text-green-800"
                  >
                    {message}
                  </p>
                )}
              </form>

              <div className="mt-7 text-center text-sm text-gray-500">
                {mode === 'login' ? t.noAccount : t.haveAccount}

                <button
                  type="button"
                  onClick={() =>
                    switchMode(mode === 'login' ? 'register' : 'login')
                  }
                  className="ml-2 font-bold text-green-800 hover:underline"
                >
                  {mode === 'login' ? t.switchRegister : t.switchLogin}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </section>
    </main>
  )
}
