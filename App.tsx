import React, { useState, useRef } from 'react';
import { AVAILABLE_PLANS, formatRupiah } from './constants';
import { Hero } from './components/Hero';
import { RegistrationForm } from './components/RegistrationForm';
import { AppView, RegistrationFormData } from './types';
import { Wifi, Check, Star, Phone, MessageCircle } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.LANDING);
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const plansRef = useRef<HTMLDivElement>(null);

  const scrollToPlans = () => {
    plansRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectPlan = (planId: string) => {
    setSelectedPlanId(planId);
    setView(AppView.FORM);
    window.scrollTo(0, 0);
  };

  const handleFormSubmit = (data: RegistrationFormData) => {
    console.log('Form Submitted:', data);
    setView(AppView.SUCCESS);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setView(AppView.LANDING);
  };

  // -- Views Rendering Logic --

  const renderHeader = () => (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-center">
          <div className="flex items-center cursor-pointer" onClick={() => setView(AppView.LANDING)}>
            <div className="bg-brand-red p-1.5 rounded mr-2">
                <Wifi className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">IndiHome<span className="text-brand-red">Register</span></span>
          </div>
          <nav className="hidden md:flex space-x-8 absolute right-0">
            <a href="#" className="text-gray-500 hover:text-brand-red px-3 py-2 text-sm font-medium">Paket Internet</a>
            <a href="#" className="text-gray-500 hover:text-brand-red px-3 py-2 text-sm font-medium">Bantuan</a>
          </nav>
        </div>
      </div>
    </header>
  );

  if (view === AppView.SUCCESS) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {renderHeader()}
        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Registrasi Berhasil!</h2>
            <p className="text-gray-600 mb-6">
              Terima kasih telah mendaftar. Tim teknisi kami akan menghubungi Anda melalui WhatsApp dalam waktu 1x24 jam untuk konfirmasi jadwal pemasangan.
            </p>
            <button 
              onClick={() => setView(AppView.LANDING)}
              className="w-full py-3 bg-brand-red text-white rounded-lg font-medium hover:bg-brand-darkRed transition-colors"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (view === AppView.FORM) {
    return (
      <div className="min-h-screen bg-gray-50">
        {renderHeader()}
        <RegistrationForm 
          selectedPlanId={selectedPlanId} 
          onBack={handleBack} 
          onSubmit={handleFormSubmit} 
        />
      </div>
    );
  }

  // Landing View
  return (
    <div className="min-h-screen bg-gray-50 font-sans relative">
      {renderHeader()}
      
      <Hero onScrollToPlans={scrollToPlans} />

      <div ref={plansRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Plans Grid */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900">Promo IndiHome Unlimited</h2>
          <p className="mt-2 text-lg text-gray-500">Internet Only + Langganan Aplikasi</p>
          <div className="mt-4 inline-block bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-2 text-sm text-yellow-800">
            <span className="font-bold">Info Penting:</span> Harga belum termasuk PPN 11%. Biaya pemasangan Rp 166.500 dibayarkan pada tagihan bulan pertama.
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {AVAILABLE_PLANS.map((plan) => (
            <div key={plan.id} className="relative bg-white flex flex-col rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              {plan.id === 'jitu-50' && (
                 <div className="absolute top-0 right-0 bg-brand-red text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                    BEST SELLER
                 </div>
              )}
              {plan.id === 'jitu-200' && (
                 <div className="absolute top-0 right-0 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                    NETFLIX
                 </div>
              )}
              <div className="p-6 flex-1">
                <h3 className="text-xl font-semibold text-gray-900">{plan.name}</h3>
                <div className="mt-4 flex items-baseline text-gray-900">
                  <span className="text-4xl font-extrabold tracking-tight">{formatRupiah(plan.price)}</span>
                  <span className="ml-1 text-xl font-semibold text-gray-500">/bln</span>
                </div>
                <div className="mt-2 bg-red-50 inline-flex items-center px-3 py-1 rounded-full">
                    <p className="text-brand-red font-bold text-xl flex items-center gap-1">
                        <Star className="w-5 h-5 fill-current" />
                        {plan.speed}
                    </p>
                </div>
                <p className="mt-4 text-gray-500 text-sm">{plan.description}</p>

                <ul role="list" className="mt-6 space-y-4">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex">
                      <Check className="flex-shrink-0 w-5 h-5 text-green-500" aria-hidden="true" />
                      <span className="ml-3 text-sm text-gray-500">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 bg-gray-50">
                <button
                  onClick={() => handleSelectPlan(plan.id)}
                  className="w-full block bg-brand-red border border-transparent rounded-md py-3 text-sm font-bold text-white text-center hover:bg-brand-darkRed transition-colors"
                >
                  Pilih Paket Ini
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* WA Contact Section from Image */}
        <div className="mt-16 bg-green-50 rounded-2xl p-8 text-center border border-green-100">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Butuh Bantuan atau Info Lebih Lanjut?</h3>
            <p className="text-gray-600 mb-6">Hubungi layanan pelanggan resmi kami untuk pertanyaan seputar pemasangan.</p>
            <a 
                href="https://wa.me/6282271337272" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-full text-white bg-green-500 hover:bg-green-600 transition-colors shadow-lg hover:shadow-green-500/30"
            >
                <MessageCircle className="w-6 h-6 mr-2" />
                WhatsApp: 0822 7133 7272
            </a>
        </div>
      </div>

      <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
              <p className="text-gray-400">&copy; 2024 IndiHome Registration Partner. All rights reserved.</p>
          </div>
      </footer>
      
      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/6282271337272" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all z-50 hover:scale-110"
        aria-label="Chat WhatsApp"
      >
        <MessageCircle className="w-8 h-8" />
      </a>
    </div>
  );
};

export default App;