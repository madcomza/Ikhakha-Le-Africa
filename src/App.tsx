/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {ContactFooter} from './components/ContactFooter';
import {FacebookFeedSection} from './components/FacebookFeedSection';
import {FieldGallerySection} from './components/FieldGallerySection';
import {HeroSection} from './components/HeroSection';
import {ImpactSection} from './components/ImpactSection';
import {Navbar} from './components/Navbar';
import {PartnerDonateSection, type SupportFocus} from './components/PartnerDonateSection';
import {ProgrammesSection} from './components/ProgrammesSection';

export default function App() {
  const [supportFocus, setSupportFocus] = useState<SupportFocus>(
    'CSI / Institutional Partnership',
  );

  const navigateToPartner = (focus: SupportFocus) => {
    setSupportFocus(focus);
    const section = document.getElementById('partner');
    section?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#1A1918]">
      <Navbar onPartnerClick={() => navigateToPartner('CSI / Institutional Partnership')} />

      <main className="flex-1">
        <HeroSection
          onPartnerClick={() => navigateToPartner('CSI / Institutional Partnership')}
          onSupportPatrollerClick={() => navigateToPartner('Support a Volunteer Patroller')}
        />
        <AboutSection />
        <ProgrammesSection />
        <ImpactSection />
        <FieldGallerySection />
        <FacebookFeedSection />
        <PartnerDonateSection
          selectedFocus={supportFocus}
          onFocusChange={setSupportFocus}
        />
      </main>

      <ContactFooter />
    </div>
  );
}
