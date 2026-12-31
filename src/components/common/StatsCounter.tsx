import React, { useEffect, useState, useRef } from 'react';

interface StatItem {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  sublabel?: string;
}

interface StatsCounterProps {
  stats: StatItem[];
  variant?: 'light' | 'corporate' | 'navy';
}

export const StatsCounter: React.FC<StatsCounterProps> = ({ stats, variant = 'corporate' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
        {stats.map((stat, idx) => (
          <CounterItem
            key={idx}
            stat={stat}
            isVisible={isVisible}
            variant={variant}
          />
        ))}
      </div>
    </div>
  );
};

const CounterItem: React.FC<{
  stat: StatItem;
  isVisible: boolean;
  variant: 'light' | 'corporate' | 'navy';
}> = ({ stat, isVisible, variant }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const end = stat.value;
    const duration = 1800; // ms
    const increment = Math.max(1, Math.floor(end / 60));
    const stepTime = Math.abs(Math.floor(duration / (end / increment)));

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isVisible, stat.value]);

  const valueColor = {
    corporate: 'text-slate-900',
    light: 'text-blue-900',
    navy: 'text-white'
  }[variant];

  const labelColor = {
    corporate: 'text-slate-600',
    light: 'text-slate-700',
    navy: 'text-slate-300'
  }[variant];

  const borderColor = {
    corporate: 'border-slate-200 bg-white',
    light: 'border-blue-100 bg-blue-50/50',
    navy: 'border-slate-800 bg-slate-900/60'
  }[variant];

  return (
    <div className={`p-6 sm:p-8 rounded-xl border ${borderColor} transition-all duration-300 hover:border-blue-600/50 shadow-sm flex flex-col justify-center`}>
      <div className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight ${valueColor} flex items-baseline`}>
        {stat.prefix}
        <span>{count.toLocaleString()}</span>
        {stat.suffix && <span className="text-blue-600 ml-0.5">{stat.suffix}</span>}
      </div>
      <div className={`mt-2 font-bold text-sm sm:text-base ${labelColor}`}>
        {stat.label}
      </div>
      {stat.sublabel && (
        <div className="mt-0.5 text-xs text-slate-400">
          {stat.sublabel}
        </div>
      )}
    </div>
  );
};
