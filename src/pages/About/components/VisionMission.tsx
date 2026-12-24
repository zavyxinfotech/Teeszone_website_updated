import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useCmsContent } from '@/hooks/useCmsContent';

export const VisionMission: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { getSectionText } = useCmsContent();
  const visionText = getSectionText(
    'about',
    'vision_mission',
    'visionText',
    'Leading Custom Apparel Manufacturer for Quality, Innovation & Customization.'
  );
  const visionImage = getSectionText(
    'about',
    'vision_mission',
    'visionImage',
    '/assets/images/about/vision-binoculars.webp'
  );
  const missionText = getSectionText(
    'about',
    'vision_mission',
    'missionText',
    'Delivering Quality Custom Apparel that Strengthens Brands and Builds Lasting Identity.'
  );
  const missionImage = getSectionText(
    'about',
    'vision_mission',
    'missionImage',
    '/assets/images/about/mission-target.webp'
  );

  return (
    <section
      className="relative w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-20 border-0"
      aria-label="TeesZone Vision and Mission"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* =====================================================================
            1. DESKTOP VIEW: SAME ROW WITH THIN VERTICAL SEPARATOR LINE
            - Left: Vision (3D Binoculars on left, text on right)
            - Center: Very thin vertical separator line
            - Right: Mission (3D Target on left, text on right)
            - ZERO card backgrounds, ZERO card borders
            ===================================================================== */}
        <div className="hidden lg:grid lg:grid-cols-[1fr_1px_1fr] items-center gap-8 xl:gap-14">
          
          {/* VISION COLUMN */}
          <div className="flex items-center gap-6 xl:gap-8 text-left">
            {/* 3D Model Icon on the Left Side */}
            <motion.div
              animate={{ y: shouldReduceMotion ? 0 : [-3, 3, -3] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-28 xl:w-36 shrink-0 pointer-events-none select-none"
            >
              <img
                src={visionImage}
                alt="TeesZone Vision 3D Model"
                className="w-full h-auto object-contain filter drop-shadow-[0_12px_24px_rgba(128,1,31,0.18)]"
                loading="eager"
              />
            </motion.div>

            {/* Text Content */}
            <div className="space-y-2">
              <h2 className="text-3xl xl:text-4xl font-heading font-black text-charcoal-900 leading-tight">
                Our <span className="text-[#80011F]">Vision</span>
              </h2>
              <p className="text-base xl:text-lg text-charcoal-600 font-normal leading-relaxed">
                {visionText}
              </p>
            </div>
          </div>

          {/* VERY THIN VERTICAL SEPARATOR LINE */}
          <div className="h-32 xl:h-36 w-[1px] bg-charcoal-200/70" aria-hidden="true" />

          {/* MISSION COLUMN */}
          <div className="flex items-center gap-6 xl:gap-8 text-left">
            {/* 3D Model Icon on the Left Side */}
            <motion.div
              animate={{ y: shouldReduceMotion ? 0 : [3, -3, 3] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-28 xl:w-36 shrink-0 pointer-events-none select-none"
            >
              <img
                src={missionImage}
                alt="TeesZone Mission 3D Model"
                className="w-full h-auto object-contain filter drop-shadow-[0_12px_24px_rgba(128,1,31,0.18)]"
                loading="eager"
              />
            </motion.div>

            {/* Text Content */}
            <div className="space-y-2">
              <h2 className="text-3xl xl:text-4xl font-heading font-black text-charcoal-900 leading-tight">
                Our <span className="text-[#80011F]">Mission</span>
              </h2>
              <p className="text-base xl:text-lg text-charcoal-600 font-normal leading-relaxed">
                {missionText}
              </p>
            </div>
          </div>

        </div>

        {/* =====================================================================
            2. MOBILE VIEW: Two-Column Clean Rows (No Horizontal Dividers)
            - Our Vision: Icon Left, Text Right
            - Our Mission: Text Left, Icon Right
            ===================================================================== */}
        <div className="block lg:hidden space-y-6 sm:space-y-8">
          
          {/* MOBILE VISION: Image Left, Text Right */}
          <div className="flex items-center gap-4 sm:gap-6 text-left">
            <motion.div
              animate={{ y: shouldReduceMotion ? 0 : [-2, 2, -2] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-20 min-[375px]:w-24 sm:w-28 shrink-0 pointer-events-none select-none"
            >
              <img
                src={visionImage}
                alt="TeesZone Vision 3D Model"
                className="w-full h-auto object-contain filter drop-shadow-[0_10px_20px_rgba(128,1,31,0.16)]"
                loading="eager"
              />
            </motion.div>
            <div className="space-y-1.5 flex-1 min-w-0">
              <h2 className="text-2xl sm:text-3xl font-heading font-black text-charcoal-900 leading-tight">
                Our <span className="text-[#80011F]">Vision</span>
              </h2>
              <p className="text-sm min-[375px]:text-base sm:text-lg text-charcoal-600 font-normal leading-relaxed">
                {visionText}
              </p>
            </div>
          </div>

          {/* MOBILE MISSION: Text Left, Image Right */}
          <div className="flex items-center justify-between gap-4 sm:gap-6 text-left">
            <div className="space-y-1.5 flex-1 min-w-0 text-left">
              <h2 className="text-2xl sm:text-3xl font-heading font-black text-charcoal-900 leading-tight">
                Our <span className="text-[#80011F]">Mission</span>
              </h2>
              <p className="text-sm min-[375px]:text-base sm:text-lg text-charcoal-600 font-normal leading-relaxed">
                {missionText}
              </p>
            </div>
            <motion.div
              animate={{ y: shouldReduceMotion ? 0 : [2, -2, 2] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-20 min-[375px]:w-24 sm:w-28 shrink-0 pointer-events-none select-none"
            >
              <img
                src={missionImage}
                alt="TeesZone Mission 3D Model"
                className="w-full h-auto object-contain filter drop-shadow-[0_10px_20px_rgba(128,1,31,0.16)]"
                loading="eager"
              />
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default VisionMission;
