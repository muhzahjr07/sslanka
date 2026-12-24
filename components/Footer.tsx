import React, { useState } from 'react';
import { COMPANY } from '../constants';

interface FooterProps {
  setActiveSection: (section: string) => void;
}

const Footer: React.FC<FooterProps> = ({ setActiveSection }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [policyModal, setPolicyModal] = useState<'privacy' | 'terms' | null>(null);

  const navigate = (section: string) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
    window.setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <>
      <footer className="footer-bg text-white py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <button type="button" onClick={() => navigate('home')} className="mb-5 block">
                <img src="./logo.png" alt={COMPANY.shortName} className="h-11 w-auto rounded-lg" />
              </button>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Sri Lanka&apos;s trusted partner for genuine IT hardware, managed infrastructure (AMC), enterprise networking, and rapid technical support since {COMPANY.founded}.
              </p>
              <div className="flex space-x-3">
                <a
                  href={`https://wa.me/${COMPANY.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-emerald-600 transition-colors"
                >
                  <i className="fa-brands fa-whatsapp"></i>
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  aria-label="Email"
                  className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <i className="fa-solid fa-envelope"></i>
                </a>
                <a
                  href={`tel:${COMPANY.hotline.replace(/\s+/g, '')}`}
                  aria-label="Phone"
                  className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <i className="fa-solid fa-phone"></i>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-5">
                Quick Links
              </h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li>
                  <button type="button" onClick={() => navigate('home')} className="hover:text-blue-400 transition-colors">
                    Home
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('store')} className="hover:text-blue-400 transition-colors">
                    Hardware Store
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('services')} className="hover:text-blue-400 transition-colors">
                    IT Services &amp; AMC
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('about')} className="hover:text-blue-400 transition-colors">
                    About Us &amp; Clients
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('contact')} className="hover:text-blue-400 transition-colors">
                    Contact &amp; Inquiries
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-5">
                Contact Desk
              </h4>
              <ul className="space-y-3.5 text-slate-400 text-sm">
                <li className="flex items-start space-x-3">
                  <i className="fa-solid fa-location-dot mt-1 text-blue-400"></i>
                  <span>{COMPANY.address}</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="fa-solid fa-phone text-blue-400"></i>
                  <a href={`tel:${COMPANY.hotline.replace(/\s+/g, '')}`} className="hover:text-white">
                    {COMPANY.hotline}
                  </a>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="fa-brands fa-whatsapp text-emerald-400"></i>
                  <a
                    href={`https://wa.me/${COMPANY.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    {COMPANY.whatsappDisplay}
                  </a>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="fa-solid fa-envelope text-blue-400"></i>
                  <a href={`mailto:${COMPANY.email}`} className="hover:text-white">
                    {COMPANY.email}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-5">
                Stock &amp; Price Alerts
              </h4>
              <p className="text-slate-400 text-sm mb-4">
                Receive monthly corporate hardware price lists and seasonal LKR offers.
              </p>
              <form onSubmit={handleSubscribe} className="flex">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="work@company.lk"
                  className="bg-slate-800 border border-slate-700 rounded-l-xl px-4 py-2.5 text-sm w-full text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="bg-blue-600 px-4 py-2.5 rounded-r-xl hover:bg-blue-500 transition-colors"
                >
                  <i className="fa-solid fa-paper-plane"></i>
                </button>
              </form>
              {subscribed && (
                <p className="mt-2.5 text-xs text-emerald-400 font-medium">
                  <i className="fa-solid fa-circle-check mr-1.5"></i>
                  Subscribed! We&apos;ll send the latest LKR catalog soon.
                </p>
              )}
            </div>
          </div>

          <div className="border-t border-slate-800 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs gap-4">
            <p>© {new Date().getFullYear()} {COMPANY.name} All rights reserved.</p>
            <div className="flex space-x-6">
              <button
                type="button"
                onClick={() => setPolicyModal('privacy')}
                className="hover:text-white transition-colors"
              >
                Privacy &amp; Data Policy
              </button>
              <button
                type="button"
                onClick={() => setPolicyModal('terms')}
                className="hover:text-white transition-colors"
              >
                Warranty &amp; Delivery Terms
              </button>
            </div>
          </div>
        </div>
      </footer>

      {policyModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
          onClick={() => setPolicyModal(null)}
        >
          <div
            className="w-full max-w-lg bg-white text-slate-900 rounded-3xl p-7 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">
                {policyModal === 'privacy' ? 'Privacy & Data Policy' : 'Warranty & Delivery Terms'}
              </h3>
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            {policyModal === 'privacy' ? (
              <p className="text-sm text-slate-600 leading-relaxed">
                Smart Solutions Lanka (Pvt) Ltd. collects order and inquiry details solely to confirm stock availability, issue commercial quotations/invoices, and arrange islandwide courier delivery. Shopping cart items are stored locally in your browser and are never shared with third-party advertisers.
              </p>
            ) : (
              <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                <li>• <strong>Islandwide Delivery:</strong> 1–2 working days within Colombo; 2–3 working days islandwide.</li>
                <li>• <strong>Agent &amp; Local Warranties:</strong> All laptops, SSDs, RAM, and UPS units carry genuine serial-tracked warranties.</li>
                <li>• <strong>Corporate Invoicing:</strong> Official VAT/commercial invoices and bank transfer receipts provided on request.</li>
              </ul>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
