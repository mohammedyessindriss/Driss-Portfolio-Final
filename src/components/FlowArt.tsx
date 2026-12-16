import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface FlowArtProps {
  children: React.ReactNode;
}

export default function FlowArt({ children }: FlowArtProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!containerRef.current || reducedMotion) return;

    const sections = Array.from(
      containerRef.current.querySelectorAll<HTMLElement>('[data-flow-section]')
    );

    if (sections.length === 0) return;

    const triggers: ScrollTrigger[] = [];

    sections.forEach((section, i) => {
      gsap.set(section, { zIndex: i + 1 });

      const inner = section.querySelector<HTMLElement>('.flow-inner');
      if (!inner) return;

      if (i > 0) {
        gsap.set(inner, {
          rotation: 10,
          transformOrigin: 'top left',
          force3D: true,
          backfaceVisibility: 'hidden',
        });

        // Only promote to a dedicated GPU layer right before/during the flip so
        // 6 giant 200vh-340vh textures don't exhaust VRAM simultaneously.
        const layerTrigger = ScrollTrigger.create({
          trigger: section,
          start: 'top 150%',
          end: 'top -30%',
          onEnter: () => { inner.style.willChange = 'transform'; },
          onEnterBack: () => { inner.style.willChange = 'transform'; },
          onLeave: () => { inner.style.willChange = 'auto'; },
          onLeaveBack: () => { inner.style.willChange = 'auto'; },
        });
        triggers.push(layerTrigger);

        const rotateTrigger = ScrollTrigger.create({
          trigger: section,
          start: 'top 85%',
          fastScrollEnd: true,
          onEnter: () => {
            inner.style.willChange = 'transform';
            gsap.to(inner, {
              rotation: 0,
              duration: 0.85,
              ease: 'power3.out',
              force3D: true,
              overwrite: 'auto',
              onStart: () => { inner.style.pointerEvents = 'none'; },
              onComplete: () => {
                inner.style.pointerEvents = 'auto';
                inner.style.willChange = 'auto';
              },
            });
          },
          onLeaveBack: () => {
            inner.style.willChange = 'transform';
            gsap.to(inner, {
              rotation: 10,
              duration: 0.45,
              ease: 'power2.in',
              force3D: true,
              overwrite: 'auto',
              onStart: () => { inner.style.pointerEvents = 'none'; },
              onComplete: () => { inner.style.pointerEvents = 'auto'; },
            });
            const prevSection = sections[i - 1];
            if (prevSection) {
              gsap.set(prevSection, { visibility: 'visible' });
            }
          },
        });
        triggers.push(rotateTrigger);

        const hideTrigger = ScrollTrigger.create({
          trigger: section,
          start: 'top -25%',
          onEnter: () => {
            const prevSection = sections[i - 1];
            if (prevSection) {
              gsap.set(prevSection, { visibility: 'hidden' });
            }
          },
          onLeaveBack: () => {
            const prevSection = sections[i - 1];
            if (prevSection) {
              gsap.set(prevSection, { visibility: 'visible' });
            }
          },
        });
        triggers.push(hideTrigger);
      }

      if (i < sections.length - 1) {
        triggers.push(
          ScrollTrigger.create({
            trigger: section,
            start: 'bottom bottom',
            end: 'bottom -180%',
            pin: true,
            pinSpacing: false,
          })
        );
      }
    });

    ScrollTrigger.refresh();

    return () => {
      triggers.forEach(t => t.kill());
    };
  }, [reducedMotion]);

  return (
    <main
      ref={containerRef}
      id="work"
      style={{ width: '100%', overflowX: 'clip' }}
    >
      {children}
    </main>
  );
}
