import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { useCmsContent } from '@/hooks/useCmsContent';

export const LocationMap: React.FC = () => {
  const { getSectionText } = useCmsContent();
  const cmsAddress = getSectionText(
    'contact',
    'contact_details',
    'address',
    'NH 544 Bengaluru–Cochin National Highway, Chithode, Erode – 638 102, Tamil Nadu, India.'
  );
  const cmsHours = getSectionText('contact', 'contact_details', 'hours', '');
  const googleMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=TeesZone+Clothing+Private+Limited,+Texvalley,+Chithode,+Erode,+Tamil+Nadu+638102';
  const googleMapsEmbedUrl =
    'https://maps.google.com/maps?q=TeesZone+Clothing+Private+Limited,+Texvalley,+Chithode,+Erode,+Tamil+Nadu+638102&t=&z=17&ie=UTF8&iwloc=B&output=embed';

  return (
    <div className="bg-white rounded-3xl p-3.5 sm:p-8 md:p-9 flex flex-col justify-start h-auto lg:h-full">
      <div>
        {/* Header */}
        <div className="mb-4 sm:mb-5">
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="w-5 h-5 text-burgundy-700 shrink-0" />
            <h3 className="text-2xl sm:text-3xl font-heading font-black text-charcoal-900">
              Visit Our <span className="text-burgundy-700">Corporate Office</span>
            </h3>
          </div>
        </div>

        {/* Interactive Google Map pinned to TeesZone Corporate Office inside Texvalley */}
        <div className="relative rounded-2xl overflow-hidden mb-4 sm:mb-5 border border-burgundy-100/70 shadow-xs bg-warm-50">
          <iframe
            title="TeesZone Corporate Office Location at Texvalley, Erode"
            src={googleMapsEmbedUrl}
            className="w-full h-56 sm:h-64 border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />

          {/* Top-Left: Open in Maps Button */}
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-3 left-3 bg-white/95 hover:bg-white text-burgundy-800 px-3 py-1.5 rounded-lg text-xs font-heading font-bold shadow-sm transition-all border border-burgundy-100 flex items-center gap-1.5 hover:shadow z-20"
          >
            <span>Open in Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Corporate Office Address Details - Clean full-width padding on mobile */}
        <div className="space-y-2.5 text-charcoal-700 bg-warm-50/70 p-3.5 sm:p-5 rounded-2xl w-full">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-burgundy-700 shrink-0 mt-1" />
            <div className="space-y-1">
              <p className="text-sm sm:text-base font-heading font-medium uppercase tracking-wider text-burgundy-700">
                TEESZONE CORPORATE OFFICE
              </p>
              <p className="font-heading font-medium text-charcoal-900 text-base sm:text-lg leading-snug">
                #2155, Fortune City, Global Market – Texvalley,
              </p>
              <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed font-normal">
                {cmsAddress}
              </p>
              <div className="text-xs sm:text-sm text-charcoal-700 font-normal pt-1 flex flex-col space-y-0.5">
                {cmsHours ? (
                  <span>{cmsHours}</span>
                ) : (
                  <>
                    <span>Office hours: Mon – Fri, 9:00 AM – 6:00 PM IST</span>
                    <span>Sat, 9:00 AM – 3:30 PM IST</span>
                  </>
                )}
              </div>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-burgundy-700 hover:text-burgundy-800 hover:underline pt-1.5"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationMap;
