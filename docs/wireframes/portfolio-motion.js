(() => {
  if (!window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);

  const prepDraw = (el) => {
    if (!el || typeof el.getTotalLength !== 'function') return 0;
    const len = Math.ceil(el.getTotalLength());
    if (len > 0) gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
    return len;
  };

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const title = document.querySelector('.display');
    const fragment = location.hash.slice(1);
    let target = null;
    if (fragment) {
      try {
        target = document.getElementById(decodeURIComponent(fragment));
      } catch (_) {
        target = document.getElementById(fragment);
      }
    }

    const isInInitialView = (el) => el.getBoundingClientRect().top < window.innerHeight;

    if (title && window.scrollY < 10 && (!target || isInInitialView(target))) {
      const intro = gsap.timeline({ defaults: { ease: 'power2.out' } });
      const heroMotion = document.querySelector('.hero-motion');
      const heroOrbit = heroMotion?.querySelector('.hm-orbit');

      if (heroMotion && heroOrbit) {
        const outerRing = heroMotion.querySelector('.hm-ring-outer');
        const midRing = heroMotion.querySelector('.hm-ring-mid');
        const arc = heroMotion.querySelector('.hm-arc');
        const axis = heroMotion.querySelector('.hm-axis');
        const nodes = heroMotion.querySelectorAll('.hm-nodes > *');

        prepDraw(outerRing);
        prepDraw(arc);
        prepDraw(axis);

        intro.fromTo(heroOrbit, {
          autoAlpha: 0,
          rotation: -14,
          scale: 0.94,
          svgOrigin: '320 276'
        }, {
          autoAlpha: 1,
          rotation: 0,
          scale: 1,
          duration: 1.35
        }, 0);

        if (outerRing) intro.to(outerRing, { strokeDashoffset: 0, duration: 1.2 }, 0.05);
        if (midRing) {
          intro.fromTo(midRing, {
            autoAlpha: 0,
            scale: 0.92,
            transformOrigin: '320px 276px'
          }, {
            autoAlpha: 1,
            scale: 1,
            duration: 0.9
          }, 0.15);
        }
        if (arc) intro.to(arc, { strokeDashoffset: 0, duration: 1.0 }, 0.18);
        if (axis) intro.to(axis, { strokeDashoffset: 0, duration: 0.85 }, 0.25);
        if (nodes.length) {
          intro.fromTo(nodes, {
            autoAlpha: 0,
            scale: 0.4,
            transformOrigin: 'center center'
          }, {
            autoAlpha: 1,
            scale: 1,
            duration: 0.4,
            stagger: 0.08,
            ease: 'back.out(1.6)'
          }, 0.55);
        }
      }

      intro.fromTo(title, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.75 }, 0);
      intro.fromTo('.hero-person', { autoAlpha: 0, y: 32 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.15);
      intro.fromTo('.hero-content, .hero-aside', { autoAlpha: 0, y: 16 }, {
        autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.12
      }, 0.35);
    }

    document.querySelectorAll('.project').forEach((project) => {
      if (isInInitialView(project)) return;

      const traces = [...project.querySelectorAll('.project-flow-svg .pf-trace')];
      const nodes = [...project.querySelectorAll('.project-flow-svg .pf-node')];
      const bridgeLine = project.querySelector('.project-bridge .pb-line');
      const bridgeNodes = [...project.querySelectorAll('.project-bridge .pb-node')];

      traces.forEach(prepDraw);
      if (bridgeLine) prepDraw(bridgeLine);
      const allNodes = [...nodes, ...bridgeNodes];
      if (allNodes.length) {
        gsap.set(allNodes, { autoAlpha: 0, scale: 0.4, transformOrigin: 'center center' });
      }

      const flowTl = gsap.timeline({
        scrollTrigger: { trigger: project, start: 'top 84%', once: true }
      });

      if (traces.length) {
        flowTl.to(traces, { strokeDashoffset: 0, duration: 0.8, stagger: 0.12, ease: 'power2.out' }, 0.05);
      }
      if (bridgeLine) {
        flowTl.to(bridgeLine, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }, 0.25);
      }
      if (allNodes.length) {
        flowTl.to(allNodes, {
          autoAlpha: 1,
          scale: 1,
          duration: 0.35,
          stagger: 0.07,
          ease: 'back.out(1.6)'
        }, 0.3);
      }
    });

    const pathWrap = document.querySelector('.path-wrap');
    const rail = pathWrap?.querySelector('.path-rail');
    const track = rail?.querySelector('.path-track');
    const trace = rail?.querySelector('.path-trace');
    const dots = pathWrap ? [...pathWrap.querySelectorAll('.path-dot')] : [];
    let careerTl = null;
    let careerAnimated = false;

    const syncRailGeometry = () => {
      if (!pathWrap || !rail || !track || !trace || dots.length < 2) return 244;
      const wrapRect = pathWrap.getBoundingClientRect();
      const firstRect = dots[0].getBoundingClientRect();
      const lastRect = dots[dots.length - 1].getBoundingClientRect();
      const topPx = (firstRect.top + firstRect.height / 2) - wrapRect.top;
      const span = Math.max(1, Math.round((lastRect.top + lastRect.height / 2) - (firstRect.top + firstRect.height / 2)));

      rail.style.top = `${topPx}px`;
      rail.style.height = `${span}px`;
      rail.removeAttribute('preserveAspectRatio');
      rail.setAttribute('viewBox', `0 0 24 ${span}`);
      track.setAttribute('y2', String(span));
      trace.setAttribute('y2', String(span));

      if (careerAnimated && careerTl) {
        if (careerTl.progress() === 1) {
          gsap.set(trace, { clearProps: 'strokeDasharray,strokeDashoffset' });
        } else if (careerTl.progress() === 0) {
          gsap.set(trace, { strokeDasharray: span, strokeDashoffset: span });
        }
      }
      return span;
    };

    if (pathWrap && rail && track && trace && dots.length >= 2) {
      const span = syncRailGeometry();
      ScrollTrigger.addEventListener('refreshInit', syncRailGeometry);

      if (!isInInitialView(pathWrap)) {
        careerAnimated = true;
        gsap.set(trace, { strokeDasharray: span, strokeDashoffset: span });
        dots.forEach((dot) => {
          prepDraw(dot.querySelector('.path-dot-ring'));
          const core = dot.querySelector('.path-dot-core');
          if (core) gsap.set(core, { scale: 0, autoAlpha: 0, transformOrigin: 'center center' });
        });

        careerTl = gsap.timeline({
          scrollTrigger: { trigger: pathWrap, start: 'top 84%', once: true }
        });
        careerTl.to(trace, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, 0);
        dots.forEach((dot, idx) => {
          const offset = idx * 0.28;
          const ring = dot.querySelector('.path-dot-ring');
          const core = dot.querySelector('.path-dot-core');
          if (ring) careerTl.to(ring, { strokeDashoffset: 0, duration: 0.35, ease: 'power2.out' }, offset);
          if (core) careerTl.to(core, { scale: 1, autoAlpha: 1, duration: 0.3, ease: 'back.out(1.8)' }, offset + 0.08);
        });
      }
    }

    const cards = '.project, .path li, .job, .skill-group, .contact-links a';
    document.querySelectorAll(`section .eyebrow, section h2, ${cards}`).forEach((element) => {
      if (element.closest('.hero-content, .hero-aside') ||
          element.matches('#ky-nang > .wrap > .eyebrow, #ky-nang > .wrap > h2') ||
          (element.matches('section .eyebrow, section h2') && element.closest(cards)) ||
          isInInitialView(element)) return;

      gsap.fromTo(element, { autoAlpha: 0, y: 20 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: { trigger: element, start: 'top 90%', once: true }
      });
    });

    return () => {
      ScrollTrigger.removeEventListener('refreshInit', syncRailGeometry);
      if (rail && track && trace) {
        rail.style.top = '';
        rail.style.height = '';
        rail.setAttribute('viewBox', '0 0 24 244');
        rail.setAttribute('preserveAspectRatio', 'none');
        track.setAttribute('y2', '244');
        trace.setAttribute('y2', '244');
      }
    };
  });
})();
