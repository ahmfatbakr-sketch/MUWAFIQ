/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import {
  MapPin,
  Shield,
  FileText,
  TrendingUp,
  CalendarDays,
  CreditCard,
  Phone,
  Mail,
  CheckCircle,
  Building,
  ArrowRight,
} from 'lucide-react';
import plottedLandAerial from './assets/images/plotted_land_aerial_1784125555344.jpg';
import modernModelCity from './assets/images/modern_model_city_1784125570716.jpg';

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 selection:bg-amber-200 selection:text-amber-900">
      {/* Navigation / Header */}
      <nav className="sticky top-0 z-50 border-b border-stone-200 bg-stone-50/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white shadow-sm">
              <Building className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-slate-900">MUWAFIQ</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-500">
                Homes and Property
              </span>
            </div>
          </div>
          <div className="hidden md:block">
            <a
              href="#pricing"
              className="rounded-full bg-amber-700 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-amber-800 hover:shadow-md"
            >
              View Investment Plans
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-stone-50 pb-24 pt-16 sm:pt-24 lg:pb-32 z-0">
        <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
          <img
            src={plottedLandAerial}
            alt="Aerial view of plotted land"
            className="h-full w-full object-cover blur-[4px] scale-105"
          />
          <div className="absolute inset-0 bg-stone-50/85 mix-blend-normal" />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-50/40 via-stone-50/70 to-stone-50" />
        </div>
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8 flex justify-center"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-slate-800 ring-1 ring-inset ring-stone-200 shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-amber-600"></span>
                Own a piece of tomorrow, Today!
              </span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-7xl"
            >
              <span className="block text-slate-900">KUSANDI ZAKIRAI</span>
              <span className="block text-stone-500">MODEL CITY</span>
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 flex items-center justify-center gap-2 text-lg text-stone-600 sm:text-xl"
            >
              <MapPin className="h-6 w-6 text-amber-700" />
              <span className="font-medium">YANKATSARI PRIVATE LAYOUT</span>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex items-center justify-center gap-x-6"
            >
              <a
                href="#pricing"
                className="group flex items-center gap-2 rounded-full bg-amber-700 px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-amber-800 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
              >
                View Plans <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#contact" className="text-sm font-semibold leading-6 text-slate-900 transition-colors hover:text-amber-700">
                Contact Us <span aria-hidden="true">→</span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-stone-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <img
                src={modernModelCity}
                alt="Modern Model City rendering"
                className="w-full rounded-2xl shadow-xl ring-1 ring-stone-200 object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:pr-8"
            >
              <h2 className="text-base font-semibold leading-7 text-amber-700">Future Ready</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Building the Community of Tomorrow
              </p>
              <p className="mt-6 text-lg leading-8 text-stone-600">
                Kusandi Zakirai Model City is meticulously planned to offer a harmonious blend of modern living and natural serenity. Investing in Yankatsari Private Layout means securing a prime piece of real estate designed for high appreciation and long-term value.
              </p>
              <div className="mt-8">
                <a
                  href="#pricing"
                  className="text-sm font-semibold leading-6 text-amber-700 hover:text-amber-800 flex items-center gap-1 group"
                >
                  Explore investment plans <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Value Proposition / Features */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-y-16 lg:max-w-none">
            {[
              {
                title: 'Secure Investment',
                description: 'Your investment is fully protected with transparent documentation and clear ownership rights.',
                icon: Shield,
              },
              {
                title: 'Registered & Gazetted',
                description: 'All lands are legally verified, fully registered, and officially gazetted by the government.',
                icon: FileText,
              },
              {
                title: 'High Returns',
                description: 'Strategically located to ensure rapid appreciation and maximum return on your investment.',
                icon: TrendingUp,
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center rounded-2xl bg-stone-50 p-8 text-center shadow-sm ring-1 ring-stone-200 transition-shadow hover:shadow-md"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-white ring-8 ring-stone-100">
                  <feature.icon className="h-7 w-7 text-amber-700" />
                </div>
                <h3 className="text-lg font-semibold leading-7 text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / Investment Plans */}
      <section id="pricing" className="bg-stone-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center lg:max-w-4xl">
            <h2 className="text-base font-semibold leading-7 text-amber-700">Investment Options</h2>
            <p className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              50x50 Plot Plans
            </p>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-stone-600">
              Choose a payment plan that fits your financial goals. Secure your plot today and build your future.
            </p>
          </div>
          
          <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {/* 24 Months Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col justify-between rounded-3xl bg-white p-8 ring-1 ring-stone-200 xl:p-10"
            >
              <div>
                <div className="flex items-center justify-between gap-x-4">
                  <h3 className="text-lg font-semibold leading-8 text-slate-900">24 Months</h3>
                  <div className="rounded-full bg-stone-100 p-2 text-stone-600">
                    <CalendarDays className="h-5 w-5" />
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-stone-600">Installment Plan</p>
                <p className="mt-6 flex items-baseline gap-x-1">
                  <span className="text-4xl font-bold tracking-tight text-slate-900">₦4,500,000</span>
                </p>
                <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-stone-600">
                  <li className="flex gap-x-3">
                    <CheckCircle className="h-6 w-5 flex-none text-amber-700" />
                    Flexible Payment Plan
                  </li>
                  <li className="flex gap-x-3">
                    <CheckCircle className="h-6 w-5 flex-none text-amber-700" />
                    Affordable Monthly Payment
                  </li>
                  <li className="flex gap-x-3">
                    <CheckCircle className="h-6 w-5 flex-none text-amber-700" />
                    Perfect for Long-term Planning
                  </li>
                </ul>
              </div>
              <a
                href="#contact"
                className="mt-8 block rounded-xl bg-stone-50 px-3 py-3.5 text-center text-sm font-semibold leading-6 text-amber-700 ring-1 ring-inset ring-amber-200 hover:bg-amber-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
              >
                Inquire Now
              </a>
            </motion.div>

            {/* 12 Months Plan - Highlighted */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative flex flex-col justify-between rounded-3xl bg-slate-900 p-8 shadow-2xl ring-1 ring-slate-900 xl:p-10"
            >
              <div className="absolute -top-4 inset-x-0 flex justify-center">
                <span className="rounded-full bg-amber-700 px-4 py-1 text-xs font-semibold tracking-wide text-white shadow-sm">MOST POPULAR</span>
              </div>
              <div>
                <div className="flex items-center justify-between gap-x-4">
                  <h3 className="text-lg font-semibold leading-8 text-white">12 Months</h3>
                  <div className="rounded-full bg-slate-800 p-2 text-stone-300">
                    <CalendarDays className="h-5 w-5" />
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-stone-400">Installment Plan</p>
                <p className="mt-6 flex items-baseline gap-x-1">
                  <span className="text-4xl font-bold tracking-tight text-white">₦4,200,000</span>
                </p>
                <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-stone-300">
                  <li className="flex gap-x-3">
                    <CheckCircle className="h-6 w-5 flex-none text-amber-500" />
                    Short-term Plan
                  </li>
                  <li className="flex gap-x-3">
                    <CheckCircle className="h-6 w-5 flex-none text-amber-500" />
                    Spread Payment Conveniently
                  </li>
                  <li className="flex gap-x-3">
                    <CheckCircle className="h-6 w-5 flex-none text-amber-500" />
                    Ideal for Smart Investors
                  </li>
                </ul>
              </div>
              <a
                href="#contact"
                className="mt-8 block rounded-xl bg-amber-700 px-3 py-3.5 text-center text-sm font-semibold leading-6 text-white shadow-sm hover:bg-amber-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
              >
                Inquire Now
              </a>
            </motion.div>

            {/* Cash Payment Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col justify-between rounded-3xl bg-white p-8 ring-1 ring-stone-200 xl:p-10"
            >
              <div>
                <div className="flex items-center justify-between gap-x-4">
                  <h3 className="text-lg font-semibold leading-8 text-slate-900">Cash Payment</h3>
                  <div className="rounded-full bg-stone-100 p-2 text-stone-600">
                    <CreditCard className="h-5 w-5" />
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-stone-600">Outright Purchase</p>
                <p className="mt-6 flex items-baseline gap-x-1">
                  <span className="text-4xl font-bold tracking-tight text-slate-900">₦4,000,000</span>
                </p>
                <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-stone-600">
                  <li className="flex gap-x-3">
                    <CheckCircle className="h-6 w-5 flex-none text-emerald-700" />
                    Instant Payment
                  </li>
                  <li className="flex gap-x-3">
                    <CheckCircle className="h-6 w-5 flex-none text-emerald-700" />
                    Best Value
                  </li>
                  <li className="flex gap-x-3">
                    <CheckCircle className="h-6 w-5 flex-none text-emerald-700" />
                    Maximum Return on Investment
                  </li>
                </ul>
              </div>
              <a
                href="#contact"
                className="mt-8 block rounded-xl bg-stone-50 px-3 py-3.5 text-center text-sm font-semibold leading-6 text-slate-900 ring-1 ring-inset ring-stone-200 hover:bg-stone-100 hover:ring-stone-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600"
              >
                Inquire Now
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section & Footer */}
      <footer id="contact" className="bg-slate-950" aria-labelledby="footer-heading">
        <h2 id="footer-heading" className="sr-only">
          Contact and Footer
        </h2>
        <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
          <div className="xl:grid xl:grid-cols-3 xl:gap-8">
            <div className="space-y-8 xl:col-span-1">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-white">
                  <Building className="h-6 w-6" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold tracking-tight text-white">MUWAFIQ</span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-400">
                    Homes and Property
                  </span>
                </div>
              </div>
              <p className="text-sm leading-6 text-stone-400">
                Building communities, creating value, and securing futures through premium real estate investments.
              </p>
            </div>
            
            <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 xl:col-span-2 xl:mt-0">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white">Contact Us</h3>
                <ul role="list" className="mt-6 space-y-6">
                  <li className="flex gap-x-3 text-sm leading-6 text-stone-400">
                    <Phone className="h-6 w-5 flex-none text-amber-600" aria-hidden="true" />
                    <div>
                      <a href="tel:+2349135353520" className="block hover:text-white transition-colors">+234 913 535 3520</a>
                      <a href="tel:+2347065434615" className="block mt-1 hover:text-white transition-colors">+234 706 543 4615</a>
                    </div>
                  </li>
                  <li className="flex gap-x-3 text-sm leading-6 text-stone-400">
                    <Mail className="h-6 w-5 flex-none text-amber-600" aria-hidden="true" />
                    <a href="mailto:muwafiqgeneral@gmail.com" className="hover:text-white transition-colors">
                      muwafiqgeneral@gmail.com
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white">Office Location</h3>
                <div className="mt-6 flex gap-x-3 text-sm leading-6 text-stone-400">
                  <MapPin className="h-6 w-5 flex-none text-amber-600" aria-hidden="true" />
                  <p>
                    No. 216 Aminu Kano Way,<br />
                    Tal'udu Round About,<br />
                    Adjacent of Best Choice Hospital,<br />
                    Kano State
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 md:flex md:items-center md:justify-between lg:mt-24">
            <div className="flex justify-center gap-x-6 md:order-2 text-xs font-medium tracking-widest text-stone-500 uppercase">
              <span>Building Communities</span>
              <span className="hidden sm:inline">•</span>
              <span>Creating Value</span>
              <span className="hidden sm:inline">•</span>
              <span>Securing Futures</span>
            </div>
            <p className="mt-8 text-center text-xs leading-5 text-stone-500 md:order-1 md:mt-0">
              &copy; {new Date().getFullYear()} Muwafiq Homes and Property. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
