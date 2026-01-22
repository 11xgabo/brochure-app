
import React from 'react';
import { 
  Ship, 
  Globe, 
  Compass, 
  Box, 
  Anchor, 
  Truck, 
  ShieldCheck, 
  Clock, 
  Users, 
  MapPin, 
  Phone, 
  Mail, 
  Globe2,
  Waves
} from 'lucide-react';
import { BRAND_COLORS } from './types';
import PlaceholderBox from './components/PlaceholderBox';

const App: React.FC = () => {
  return (
    <div className="flex flex-col items-center py-10 bg-slate-100 min-h-screen">
      <div className="mb-10 text-center max-w-2xl px-4">
        <h1 className="text-3xl font-bold text-[#003366] mb-2">Brochure Design Concept</h1>
        <p className="text-gray-600 italic">Southern Chile Shipping and Logistics - Visual Prototype</p>
      </div>

      {/* --- COVER PAGE --- */}
      <section className="brochure-page flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className="w-32 h-16">
            <PlaceholderBox label="[LOGO HERE]" height="h-full" />
          </div>
          <div className="text-right">
             <h2 className="text-sm font-bold uppercase tracking-widest text-[#003366]">[COMPANY NAME HERE]</h2>
          </div>
        </div>

        <div className="mt-12">
          <div className="h-1 bg-[#00AEEF] w-24 mb-6"></div>
          <h1 className="text-6xl font-black text-[#003366] leading-tight uppercase">
            [COMPANY NAME HERE]
          </h1>
          <h2 className="text-2xl mt-4 font-light tracking-wide text-[#00AEEF] italic">
            [TAGLINE HERE]
          </h2>
        </div>

        <div className="relative mt-12 flex-grow">
           <PlaceholderBox 
              label="[HERO IMAGE HERE]" 
              height="h-full" 
              icon={<Ship size={80} className="text-[#00AEEF] opacity-30" />}
            />
            {/* Design elements */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-[#003366] opacity-10 blur-2xl"></div>
            <div className="absolute top-10 -left-10 w-64 h-64 rounded-full bg-[#00AEEF] opacity-5 blur-3xl"></div>
        </div>

        <div className="mt-12 border-t pt-8 flex justify-between items-end">
          <div className="flex gap-4">
            <Waves className="text-[#00AEEF]" size={24} />
            <Anchor className="text-[#003366]" size={24} />
          </div>
          <p className="text-[#C0C0C0] text-xs font-medium tracking-widest uppercase">
            Maritime Excellence Since 2024
          </p>
        </div>
      </section>

      {/* --- INSIDE PAGE 1: ABOUT US --- */}
      <section className="brochure-page">
        <div className="flex flex-col h-full">
          <div className="mb-12">
             <h3 className="text-[#00AEEF] font-bold text-lg uppercase tracking-widest mb-1">Introduction</h3>
             <h2 className="text-4xl font-black text-[#003366] uppercase">[ABOUT US TITLE HERE]</h2>
          </div>

          <div className="grid grid-cols-2 gap-12 flex-grow">
            <div className="space-y-6">
              <div className="text-gray-600 leading-relaxed text-lg italic">
                [ABOUT US TEXT HERE]
              </div>
              <div className="text-gray-500 leading-relaxed">
                [ADDITIONAL CONTEXT OR SECONDARY TEXT HERE]
              </div>
              <div className="pt-8">
                 <PlaceholderBox label="[LOGO VARIATION]" height="h-16 w-32" />
              </div>
            </div>
            <div>
               <PlaceholderBox 
                label="[IMAGE OR ILLUSTRATION HERE]" 
                height="h-full" 
                icon={<Box size={64} className="text-gray-200" />}
              />
            </div>
          </div>

          <div className="h-16 bg-[#003366] -mx-[20mm] -mb-[20mm] mt-auto flex items-center px-[20mm] justify-between">
            <span className="text-white text-xs tracking-widest uppercase opacity-50">Page 01</span>
            <div className="h-0.5 bg-[#00AEEF] w-32"></div>
          </div>
        </div>
      </section>

      {/* --- INSIDE PAGE 2: VISION & MISSION --- */}
      <section className="brochure-page">
         <div className="flex flex-col h-full">
            <div className="grid grid-cols-2 h-full gap-0 -m-[20mm]">
              {/* Left Column: Vision */}
              <div className="bg-[#003366] p-[20mm] flex flex-col justify-center text-white">
                <div className="mb-8">
                  <div className="w-16 h-16 bg-[#00AEEF] rounded-full flex items-center justify-center mb-6">
                    <Compass size={32} />
                  </div>
                  <h2 className="text-3xl font-black uppercase tracking-tight mb-4">[VISION TITLE HERE]</h2>
                  <div className="w-12 h-1 bg-white mb-6"></div>
                  <p className="text-blue-100 leading-relaxed text-lg">
                    [VISION DESCRIPTION HERE]
                  </p>
                </div>
                <div className="mt-8 border border-white/20 p-6 rounded-lg">
                  <PlaceholderBox label="[ICON HERE]" height="h-24" className="bg-white/5 border-white/20" />
                </div>
              </div>

              {/* Right Column: Mission */}
              <div className="bg-white p-[20mm] flex flex-col justify-center">
                <div className="mb-8">
                  <div className="w-16 h-16 bg-[#003366] rounded-full flex items-center justify-center mb-6 text-white">
                    <Globe size={32} />
                  </div>
                  <h2 className="text-3xl font-black text-[#003366] uppercase tracking-tight mb-4">[MISSION TITLE HERE]</h2>
                  <div className="w-12 h-1 bg-[#00AEEF] mb-6"></div>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    [MISSION DESCRIPTION HERE]
                  </p>
                </div>
                <div className="mt-8">
                  <PlaceholderBox label="[ICON HERE]" height="h-24" />
                </div>
              </div>
            </div>
         </div>
      </section>

      {/* --- INSIDE PAGE 3: SERVICES --- */}
      <section className="brochure-page">
         <div className="flex flex-col h-full">
            <div className="text-center mb-16">
              <h3 className="text-[#00AEEF] font-bold text-lg uppercase tracking-widest mb-1">Our Expertise</h3>
              <h2 className="text-4xl font-black text-[#003366] uppercase">[SERVICES TITLE HERE]</h2>
              <div className="w-24 h-1 bg-[#C0C0C0] mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-2 gap-8 flex-grow">
              <div className="group border-l-4 border-[#00AEEF] p-8 bg-gray-50 flex flex-col justify-between">
                <div>
                  <Truck size={40} className="text-[#003366] mb-6" />
                  <h4 className="text-xl font-bold text-[#003366] mb-4">[SERVICE 1 TITLE]</h4>
                  <p className="text-gray-500 text-sm mb-6">
                    [SERVICE 1 ICON + TEXT HERE]
                  </p>
                </div>
                <PlaceholderBox label="SERVICE PREVIEW" height="h-24" className="bg-white border-gray-200" />
              </div>

              <div className="group border-l-4 border-[#003366] p-8 bg-gray-50 flex flex-col justify-between">
                <div>
                  <Box size={40} className="text-[#00AEEF] mb-6" />
                  <h4 className="text-xl font-bold text-[#003366] mb-4">[SERVICE 2 TITLE]</h4>
                  <p className="text-gray-500 text-sm mb-6">
                    [SERVICE 2 ICON + TEXT HERE]
                  </p>
                </div>
                <PlaceholderBox label="SERVICE PREVIEW" height="h-24" className="bg-white border-gray-200" />
              </div>

              <div className="group border-l-4 border-[#003366] p-8 bg-gray-50 flex flex-col justify-between">
                <div>
                  <Ship size={40} className="text-[#00AEEF] mb-6" />
                  <h4 className="text-xl font-bold text-[#003366] mb-4">[SERVICE 3 TITLE]</h4>
                  <p className="text-gray-500 text-sm mb-6">
                    [SERVICE 3 ICON + TEXT HERE]
                  </p>
                </div>
                <PlaceholderBox label="SERVICE PREVIEW" height="h-24" className="bg-white border-gray-200" />
              </div>

              <div className="group border-l-4 border-[#00AEEF] p-8 bg-gray-50 flex flex-col justify-between">
                <div>
                  <Anchor size={40} className="text-[#003366] mb-6" />
                  <h4 className="text-xl font-bold text-[#003366] mb-4">[SERVICE 4 TITLE]</h4>
                  <p className="text-gray-500 text-sm mb-6">
                    [SERVICE 4 ICON + TEXT HERE]
                  </p>
                </div>
                <PlaceholderBox label="SERVICE PREVIEW" height="h-24" className="bg-white border-gray-200" />
              </div>
            </div>

            <div className="mt-12 p-6 bg-[#003366] text-white flex justify-between items-center rounded-sm">
               <span className="font-bold text-sm tracking-widest uppercase">Global Network. Local Expertise.</span>
               <div className="flex gap-2">
                 <div className="w-2 h-2 rounded-full bg-white opacity-20"></div>
                 <div className="w-2 h-2 rounded-full bg-white opacity-50"></div>
                 <div className="w-2 h-2 rounded-full bg-[#00AEEF]"></div>
               </div>
            </div>
         </div>
      </section>

      {/* --- INSIDE PAGE 4: WHY CHOOSE US --- */}
      <section className="brochure-page">
         <div className="flex flex-col h-full">
            <div className="mb-16">
              <h3 className="text-[#00AEEF] font-bold text-lg uppercase tracking-widest mb-1">The Advantage</h3>
              <h2 className="text-4xl font-black text-[#003366] uppercase">[WHY CHOOSE US TITLE HERE]</h2>
            </div>

            <div className="flex-grow flex flex-col gap-12">
               <div className="flex items-start gap-8">
                 <div className="flex-shrink-0 w-16 h-16 bg-slate-50 flex items-center justify-center rounded-xl shadow-sm border border-slate-100">
                   <ShieldCheck size={32} className="text-[#003366]" />
                 </div>
                 <div>
                   <h4 className="text-xl font-bold text-[#003366] uppercase mb-2">Safety & Reliability</h4>
                   <p className="text-gray-600 leading-relaxed">[ADVANTAGE 1 + ICON HERE]</p>
                 </div>
               </div>

               <div className="flex items-start gap-8">
                 <div className="flex-shrink-0 w-16 h-16 bg-slate-50 flex items-center justify-center rounded-xl shadow-sm border border-slate-100">
                   <Clock size={32} className="text-[#00AEEF]" />
                 </div>
                 <div>
                   <h4 className="text-xl font-bold text-[#003366] uppercase mb-2">Efficiency</h4>
                   <p className="text-gray-600 leading-relaxed">[ADVANTAGE 2 + ICON HERE]</p>
                 </div>
               </div>

               <div className="flex items-start gap-8">
                 <div className="flex-shrink-0 w-16 h-16 bg-slate-50 flex items-center justify-center rounded-xl shadow-sm border border-slate-100">
                   <Users size={32} className="text-[#003366]" />
                 </div>
                 <div>
                   <h4 className="text-xl font-bold text-[#003366] uppercase mb-2">Professional Team</h4>
                   <p className="text-gray-600 leading-relaxed">[ADVANTAGE 3 + ICON HERE]</p>
                 </div>
               </div>

               <div className="flex items-start gap-8">
                 <div className="flex-shrink-0 w-16 h-16 bg-slate-50 flex items-center justify-center rounded-xl shadow-sm border border-slate-100">
                   <Globe2 size={32} className="text-[#00AEEF]" />
                 </div>
                 <div>
                   <h4 className="text-xl font-bold text-[#003366] uppercase mb-2">Global Connectivity</h4>
                   <p className="text-gray-600 leading-relaxed">[ADVANTAGE 4 + ICON HERE]</p>
                 </div>
               </div>
            </div>

            <div className="mt-12">
               <PlaceholderBox label="[CUSTOMER TRUST IMAGE / LOGOS]" height="h-32" />
            </div>
         </div>
      </section>

      {/* --- BACK PAGE: CONTACT --- */}
      <section className="brochure-page bg-[#003366] text-white overflow-hidden">
         <div className="flex flex-col h-full relative z-10">
            <div className="flex-grow flex flex-col justify-center items-center text-center">
               <div className="w-24 h-24 mb-12">
                  <PlaceholderBox 
                    label="[LOGO HERE]" 
                    height="h-full" 
                    className="bg-white/10 border-white/20 text-white" 
                  />
               </div>
               
               <h2 className="text-4xl font-black uppercase tracking-tight mb-4">[CONTACT TITLE HERE]</h2>
               <div className="w-24 h-1 bg-[#00AEEF] mb-16"></div>

               <div className="space-y-10 max-w-md w-full">
                  <div className="flex items-center gap-6 text-left group">
                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#00AEEF] transition-colors">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <h5 className="text-[10px] uppercase tracking-widest text-[#00AEEF] font-bold mb-1">Our Location</h5>
                      <p className="text-lg opacity-80">[ADDRESS HERE]</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-left group">
                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#00AEEF] transition-colors">
                      <Phone size={20} />
                    </div>
                    <div>
                      <h5 className="text-[10px] uppercase tracking-widest text-[#00AEEF] font-bold mb-1">Call Us</h5>
                      <p className="text-lg opacity-80">[PHONE HERE]</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-left group">
                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#00AEEF] transition-colors">
                      <Mail size={20} />
                    </div>
                    <div>
                      <h5 className="text-[10px] uppercase tracking-widest text-[#00AEEF] font-bold mb-1">Email Us</h5>
                      <p className="text-lg opacity-80">[EMAIL HERE]</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-left group">
                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#00AEEF] transition-colors">
                      <Globe size={20} />
                    </div>
                    <div>
                      <h5 className="text-[10px] uppercase tracking-widest text-[#00AEEF] font-bold mb-1">Website</h5>
                      <p className="text-lg opacity-80">[URL HERE]</p>
                    </div>
                  </div>
               </div>
            </div>

            <div className="mt-auto border-t border-white/10 pt-8 flex justify-between items-center opacity-40 text-[10px] tracking-widest uppercase">
               <span>© 2024 Southern Chile Shipping</span>
               <div className="w-20 h-8">
                 <PlaceholderBox 
                   label="[LOGO]" 
                   height="h-full" 
                   className="bg-transparent border-white/20 text-white" 
                 />
               </div>
               <span>Logistics Solutions</span>
            </div>
         </div>

         {/* Decoration for back page */}
         <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#00AEEF] opacity-10 blur-3xl"></div>
         <div className="absolute top-0 right-0 p-8">
            <Waves size={120} className="text-white opacity-5" />
         </div>
      </section>

      <div className="fixed bottom-6 right-6 flex flex-col gap-2">
        <button 
          onClick={() => window.print()}
          className="bg-[#003366] text-white px-6 py-3 rounded-full shadow-xl hover:bg-[#00AEEF] transition-all flex items-center gap-2 font-bold"
        >
          <Ship size={20} />
          Print / Export PDF
        </button>
      </div>
    </div>
  );
};

export default App;
