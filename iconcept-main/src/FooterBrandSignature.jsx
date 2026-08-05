import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const BRAND_NAME = "SAMEER AGRAWAL";

export const FooterBrandSignature = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const letters = container.querySelectorAll('.signature-letter');
    if (!letters || letters.length === 0) return;

    let ctx = gsap.context(() => {
      // Initial hidden state
      gsap.set(letters, {
        yPercent: 130,
        opacity: 0
      });

      let hasAnimated = false;
      const animateIn = () => {
        if (hasAnimated) return;
        hasAnimated = true;

        gsap.to(letters, {
          yPercent: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.035,
          ease: 'power3.out',
          overwrite: 'auto'
        });
      };

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            animateIn();
            observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );

      observer.observe(container);

      // Trigger if already visible on mount
      const rect = container.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        animateIn();
      }

      return () => observer.disconnect();
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="luxury-footer-signature-container" ref={containerRef}>
      {/* Guaranteed Single Line Brand Signature Reveal */}
      <div className="footer-signature-reveal-wrap">
        <h2 className="footer-brand-signature-text">
          {BRAND_NAME.split('').map((char, index) => {
            if (char === ' ') {
              return (
                <span
                  key={index}
                  className="signature-space"
                  style={{ display: 'inline-block', width: '0.28em' }}
                >
                  &nbsp;
                </span>
              );
            }

            return (
              <span key={index} className="signature-letter-mask">
                <span className="signature-letter">{char}</span>
              </span>
            );
          })}
        </h2>
      </div>
    </div>
  );
};

export default FooterBrandSignature;
