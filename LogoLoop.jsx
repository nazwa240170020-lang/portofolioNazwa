import { useCallback, useEffect, useMemo, useRef, useState, memo } from 'react';

const SMOOTH_TAU = 0.25;

const techData = [
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Laravel",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
  },
  {
    name: "Tailwind CSS",
    icon: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg",
  },
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "PHP",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
  },
  {
    name: "MySQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
  {
    name: "Figma",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
  },
  {
    name: "GitHub",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  {
    name: "Next.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  {
    name: "HTML5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS3",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
];
export const LogoLoop = memo(({
  speed = 100,
  direction = 'left',
  logoHeight = 65,
  gap = 70,
  pauseOnHover = false,
  width = '100%',
}) => {
  const containerRef = useRef(null);
  const trackRef     = useRef(null);
  const seqRef       = useRef(null);
  const rafRef       = useRef(null);
  const lastRef      = useRef(null);
  const offsetRef    = useRef(0);
  const velocityRef  = useRef(0);

  const [seqWidth, setSeqWidth]   = useState(0);
  const [copyCount, setCopyCount] = useState(3);
  const [isHovered, setIsHovered] = useState(false);

  const targetVelocity = direction === 'left' ? Math.abs(speed) : -Math.abs(speed);

  // Hitung lebar sequence dan berapa copy yang dibutuhkan
  const updateSize = useCallback(() => {
    const containerW = containerRef.current?.clientWidth ?? 0;
    const rect = seqRef.current?.getBoundingClientRect();
    if (rect?.width) {
      setSeqWidth(rect.width);
      setCopyCount(Math.max(3, Math.ceil(containerW / rect.width) + 2));
    }
  }, []);

  useEffect(() => {
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [updateSize]);

  // Animation loop
  useEffect(() => {
    const track = trackRef.current;
    if (!track || seqWidth === 0) return;

    const animate = (t) => {
      if (lastRef.current === null) lastRef.current = t;
      const dt = Math.min((t - lastRef.current) / 1000, 0.1);
      lastRef.current = t;

      const target = isHovered ? 0 : targetVelocity;
      velocityRef.current += (target - velocityRef.current) * (1 - Math.exp(-dt / SMOOTH_TAU));

      offsetRef.current = (offsetRef.current + velocityRef.current * dt + seqWidth) % seqWidth;
      track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [targetVelocity, seqWidth, isHovered]);

  const listStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: gap,
    listStyle: 'none',
    margin: 0,
    padding: `0 ${gap / 2}px`,
    flexShrink: 0,
  };

const SingleList = ({ refProp }) => (
  <ul style={listStyle} ref={refProp}>
    {techData.map((item, idx) => (
      <li
        key={idx}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <img
          src={item.icon}
          alt={item.name}
          style={{
            height: logoHeight,
            width: logoHeight,
            objectFit: 'contain',
          }}
        />
      </li>
    ))}
  </ul>
);

  return (
    <div
      ref={containerRef}
      style={{ width, overflow: 'hidden' }}
      onMouseEnter={() => pauseOnHover && setIsHovered(true)}
      onMouseLeave={() => pauseOnHover && setIsHovered(false)}
    >
      <div
        ref={trackRef}
        style={{ display: 'flex', willChange: 'transform' }}
      >
        {Array.from({ length: copyCount }, (_, i) => (
          <SingleList key={i} refProp={i === 0 ? seqRef : undefined} />
        ))}
      </div>
    </div>
  );
});

export default LogoLoop;