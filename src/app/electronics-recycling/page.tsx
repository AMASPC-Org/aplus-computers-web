import type { Metadata } from 'next';
import { BUSINESS } from '@/data/business';

export const metadata: Metadata = {
  title: 'Electronics Recycling in Olympia | A+ Computers',
  description: 'Free E-Cycle Washington drop-off for computers, monitors, and TVs at A+ Computers Olympia. See what the program covers, what we accept separately, and how to prepare devices.',
  alternates: { canonical: `${BUSINESS.canonicalUrl}/electronics-recycling` },
};

export default function ElectronicsRecyclingPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Electronics Recycling at A+ Computers Olympia</h1>
      <p className="mb-4">
        Drop off covered electronics for free through Washington’s E-Cycle program during our hours
        ({BUSINESS.hoursDisplay}). Call ahead if you are unsure about an item or quantity.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">What E-Cycle Washington Covers (Free for Eligible Drop-offs)</h2>
      <ul className="list-disc pl-5 mb-4">
        <li>Desktop and laptop computers</li>
        <li>Monitors and televisions (all types and sizes)</li>
        <li>Tablets, e-readers, and portable DVD players</li>
      </ul>
      <p className="mb-4">
        Eligible: Washington residents, schools, businesses with fewer than 50 employees, and small governments.
        Typical limit is 10 covered items per visit. For larger quantities call WMMFA at (855) 674-5871.
        Badly damaged items (for example a TV with a broken tube) may be refused — call us first.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Items We May Accept Separately (Call First)</h2>
      <p className="mb-4">
        Printers, keyboards, mice, cell phones, cables, and some other electronics are <strong>not covered</strong> by E-Cycle.
        We sometimes accept them under store policy. Call {BUSINESS.phoneDisplay} before bringing non-covered items
        so we can confirm current acceptance and any fees.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Prepare Your Device</h2>
      <p className="mb-4">
        Back up your files and remove personal data before drop-off. If you’re unsure how to prepare a device,
        call us before bringing it in. We do not claim to erase drives, provide certified destruction, or guarantee data removal.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Drop-off, Business & Bulk</h2>
      <p className="mb-2">Hours: {BUSINESS.hoursDisplay}</p>
      <p className="mb-2">Address: {BUSINESS.fullAddress}</p>
      <p className="mb-2">Phone: <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a></p>
      <p className="mb-4">
        <a href={BUSINESS.googleMapsDirectionsUrl} target="_blank" rel="noopener noreferrer">Get directions</a>
      </p>
      <p className="mb-4">
        Business or bulk loads (more than 10 covered items, or non-covered equipment): call first.
        We can discuss options; we do not publish fixed bulk pricing.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Official Resources</h2>
      <ul className="list-disc pl-5">
        <li><a href="https://ecology.wa.gov/waste-toxics/reducing-recycling-waste/our-recycling-programs/electronics-e-cycle" target="_blank" rel="noopener">Washington Department of Ecology – E-Cycle</a></li>
        <li><a href="https://ecyclewa.org/" target="_blank" rel="noopener">E-Cycle Washington locator</a></li>
        <li><a href="https://1800recycle.wa.gov/" target="_blank" rel="noopener">1-800-RECYCLE</a></li>
      </ul>
    </main>
  );
}
