import React, { useMemo } from 'react';

/**
 * Adds living environmental movement over painted backgrounds:
 * floating sunlit dust motes, drifting gulmohar petals, soft sunbeams,
 * or glowing twilight fireflies depending on the scene mood.
 */
export default function AtmosphericLayer({ type = 'morning' }) {
  const particles = useMemo(() => {
    if (type === 'fireflies') {
      return Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 73) % 88)}%`,
        top: `${28 + ((i * 37) % 58)}%`,
        size: 4 + (i % 4),
        delay: `${(i * 0.7) % 5}s`,
        duration: `${4.5 + (i % 4) * 1.1}s`,
      }));
    }
    if (type === 'petals') {
      return Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: `${(i * 11) % 92}%`,
        top: `-${5 + (i % 4) * 5}%`,
        delay: `${(i * 1.3) % 9}s`,
        duration: `${10 + (i % 5) * 2.2}s`,
      }));
    }
    return Array.from({ length: type === 'cool' ? 7 : 14 }, (_, i) => ({
      id: i,
      left: `${5 + ((i * 61) % 90)}%`,
      top: `${16 + ((i * 43) % 66)}%`,
      size: 3 + (i % 4) * 1.4,
      delay: `${(i * 0.9) % 7}s`,
      duration: `${7 + (i % 5) * 1.8}s`,
    }));
  }, [type]);

  return (
    <div className="atmosphere-layer" aria-hidden="true">
      {(type === 'morning' || type === 'dust') && (
        <>
          <div className="atmo-sunbeam" style={{ left: '12%' }} />
          <div className="atmo-sunbeam" style={{ left: '34%', animationDelay: '2.4s', opacity: 0.16 }} />
        </>
      )}

      {type === 'fireflies' &&
        particles.map((p) => (
          <span
            key={p.id}
            className="atmo-firefly"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}

      {type === 'petals' &&
        particles.map((p) => (
          <span
            key={p.id}
            className="atmo-petal"
            style={{
              left: p.left,
              top: p.top,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}

      {(type === 'morning' || type === 'dust' || type === 'cool') &&
        particles.map((p) => (
          <span
            key={p.id}
            className="atmo-mote"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
    </div>
  );
}
