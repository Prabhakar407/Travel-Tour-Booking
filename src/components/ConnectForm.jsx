import { motion } from 'framer-motion';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { useState } from 'react';

export default function ConnectForm({
  heading = 'Connect With Us',
  subheading = 'Fill in your details below so our travel advisor can reach out.',
  compact = false,
}) {
  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [travelInterest, setTravelInterest] = useState('Domestic & International');
  const [comment, setComment] = useState('');
  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const inquiryId = `INQ-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    setSubmittedData({
      inquiryId,
      customerName,
      mobileNumber,
      email,
      travelInterest,
      comment,
    });
  };

  if (submittedData) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex h-full flex-col items-center justify-center py-8 text-center"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E9F6F6] text-[#009890]">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <span className="mt-4 rounded-full bg-[#F2DEB6] px-3 py-1 font-mono text-xs font-bold text-[#073B3A]">
          Inquiry #{submittedData.inquiryId}
        </span>
        <h3 className="mt-3 font-serif text-3xl font-bold text-[#073B3A]">
          Thank You, {submittedData.customerName}!
        </h3>
        <p className="mt-2 max-w-md text-sm text-[#073B3A]/75">
          We have received your details and our travel specialist will contact you shortly.
        </p>

        <div className="mt-6 w-full max-w-md space-y-2 rounded-2xl border border-[#009890]/20 bg-[#E9F6F6]/60 p-5 text-left text-xs">
          <div className="flex justify-between gap-2">
            <span className="text-[#073B3A]/65">Mobile Number</span>
            <span className="font-semibold">{submittedData.mobileNumber}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-[#073B3A]/65">Email</span>
            <span className="font-semibold">{submittedData.email}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-[#073B3A]/65">Travel Interest</span>
            <span className="font-semibold">{submittedData.travelInterest}</span>
          </div>
          {submittedData.comment && (
            <div className="border-t border-[#009890]/15 pt-2">
              <span className="block text-[#073B3A]/65">Comment</span>
              <span className="mt-0.5 block font-medium text-[#073B3A]">
                {submittedData.comment}
              </span>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmittedData(null);
            setCustomerName('');
            setMobileNumber('');
            setEmail('');
            setComment('');
          }}
          className="mt-7 rounded-lg bg-[#FC6042] px-6 py-3 text-sm font-bold text-white hover:bg-[#e55034] cursor-pointer"
        >
          Submit Another Request
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? 'space-y-3 qhd:space-y-[1svh]' : 'space-y-4'}>
      <div
        className={`flex items-center justify-between border-b border-[#073B3A]/10 ${
          compact ? 'pb-2.5 qhd:pb-[0.8svh]' : 'pb-3.5'
        }`}
      >
        <div>
          <h2
            className={`font-serif text-2xl font-bold text-[#073B3A] ${
              compact ? 'qhd:text-[clamp(1.25rem,2.3svh,2rem)]' : ''
            }`}
          >
            {heading}
          </h2>
          <p className="mt-0.5 text-xs text-[#073B3A]/65">{subheading}</p>
        </div>
        <MessageCircle className="h-6 w-6 shrink-0 text-[#009890]" />
      </div>

      <div
        className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
          compact ? 'qhd:gap-x-[1.5vw] qhd:gap-y-[0.9svh]' : ''
        }`}
      >
        <div>
          <label className="mb-1 block text-xs font-bold text-[#073B3A]">
            Customer Name *
          </label>
          <input
            required
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="e.g. Priya Sharma"
            className="w-full rounded-md border border-[#38BDF8] bg-[#E9F6F6]/40 px-3.5 py-2 text-sm text-[#073B3A] focus:border-[#00C1D4] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#073B3A]">
            Mobile Number *
          </label>
          <input
            required
            type="tel"
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full rounded-md border border-[#38BDF8] bg-[#E9F6F6]/40 px-3.5 py-2 text-sm text-[#073B3A] focus:border-[#00C1D4] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#073B3A]">Email *</label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-md border border-[#38BDF8] bg-[#E9F6F6]/40 px-3.5 py-2 text-sm text-[#073B3A] focus:border-[#00C1D4] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-[#073B3A]">
            Travel Interest *
          </label>
          <select
            value={travelInterest}
            onChange={(e) => setTravelInterest(e.target.value)}
            className="w-full rounded-md border border-[#38BDF8] bg-[#E9F6F6]/40 px-3.5 py-2 text-sm text-[#073B3A] focus:border-[#00C1D4] focus:bg-white focus:outline-none"
          >
            <option value="Domestic (India)">Domestic (India)</option>
            <option value="International">International</option>
            <option value="Domestic & International">Domestic & International</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-bold text-[#073B3A]">Comment</label>
          <textarea
            rows={compact ? 2 : 4}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Tell us about your preferred destination, travel dates, or any questions..."
            className={`w-full rounded-md border border-[#38BDF8] bg-[#E9F6F6]/40 px-3.5 py-2 text-sm text-[#073B3A] focus:border-[#00C1D4] focus:bg-white focus:outline-none ${
              compact ? 'qhd:h-[5.5svh] qhd:py-[0.5svh]' : ''
            }`}
          />
      </div>

      <div className="flex justify-center">
        <button
          type="submit"
          className={`inline-flex w-auto items-center justify-center gap-2 rounded-lg bg-[#FC6042] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#FC6042]/25 transition hover:bg-[#e55034] cursor-pointer ${
            compact ? 'qhd:py-[0.75svh]' : ''
          }`}
        >
          <Send className="h-4 w-4" />
          Submit
        </button>
      </div>
    </form>
  );
}
