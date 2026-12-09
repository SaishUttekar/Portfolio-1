import React, { useEffect, useState } from 'react';
import Lanyard from './Lanyard';
import { buildBackCardTexture } from '../utils/idCardTexture';

const FRONT_ARTWORK_URL = '/assets/images/saish-card-front.jpg';

/**
 * Full-viewport fixed interactive 3D Lanyard overlay.
 * Initially hangs on the right side of the viewport (or centered on mobile)
 * while allowing the user to drag and swing it freely across the entire screen.
 */
export const AboutLanyard = () => {
  const [backImage, setBackImage] = useState(null);
  const [webglUnsupported, setWebglUnsupported] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );

  useEffect(() => {
    let active = true;
    buildBackCardTexture().then((tex) => {
      if (active) setBackImage(tex);
    });

    const onResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      active = false;
      window.removeEventListener('resize', onResize);
    };
  }, []);

  if (webglUnsupported) {
    return (
      <div className="about_lanyardFallbackViewport" role="region" aria-label="Saish Uttekar ID Card">
        <div className="about_lanyardFallbackStrap" />
        <div className="about_lanyardFallbackCard about_lanyardFallbackArtwork">
          <img src={FRONT_ARTWORK_URL} alt="Saish portrait card" />
        </div>
      </div>
    );
  }

  if (!backImage) {
    return null;
  }

  return (
    <div className="about_lanyardViewport" aria-label="Interactive 3D Lanyard">
      <Lanyard
        frontImage={FRONT_ARTWORK_URL}
        backImage={backImage}
        imageFit="cover"
        cardColor="#0d0d11"
        orientation="portrait"
        finish="glossy"
        cornerRadius={0.28}
        size={isMobile ? 0.38 : 0.46}
        anchor={isMobile ? 'center' : 'right'}
        strapLength={isMobile ? 0.36 : 0.44}
        strapColor="#121216"
        strapWidth={0.62}
        metal="silver"
        gravity={1}
        damping={0.48}
        elasticity={0.55}
        breeze={0}
        interactive={true}
        intro={true}
        passThrough={true}
        onUnsupported={() => setWebglUnsupported(true)}
      />
    </div>
  );
};
