import React from 'react';

interface AirflowDiagramProps {
  className?: string;
  animate?: boolean;
}

const AirflowDiagram: React.FC<AirflowDiagramProps> = ({ className = '', animate = true }) => {
  return (
    <svg
      viewBox="0 0 320 180"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="airflow-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.15" />
          <stop offset="0.55" stopColor="currentColor" stopOpacity="0.85" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      <rect x="22" y="52" width="92" height="34" rx="8" stroke="currentColor" strokeOpacity="0.3" />
      <path d="M38 78h60" stroke="currentColor" strokeOpacity="0.55" strokeLinecap="round" />
      <circle cx="48" cy="67" r="2" fill="currentColor" fillOpacity="0.8" />
      <path d="M62 67h30" stroke="currentColor" strokeOpacity="0.35" strokeLinecap="round" />

      {[0, 1, 2, 3].map((index) => (
        <path
          key={index}
          d={`M124 ${69 + index * 10} C 172 ${69 + index * 10}, 184 ${43 + index * 18}, 240 ${
            43 + index * 18
          } S 286 ${69 + index * 4}, 302 ${69 + index * 4}`}
          stroke="url(#airflow-fade)"
          strokeWidth={index === 1 ? 1.8 : 1.1}
          strokeLinecap="round"
          className={animate ? `airflow-line ${index % 2 === 0 ? 'airflow-line-slow' : ''}` : ''}
          style={{ animationDelay: `${index * -2.4}s` }}
        />
      ))}

      <circle cx="264" cy="45" r="3.5" fill="currentColor" fillOpacity="0.7" />
      <circle cx="281" cy="77" r="2" fill="currentColor" fillOpacity="0.45" />
      <circle cx="252" cy="112" r="2.5" fill="currentColor" fillOpacity="0.55" />
    </svg>
  );
};

export default AirflowDiagram;
