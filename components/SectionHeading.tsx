import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  onDark?: boolean;
  className?: string;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  action,
  onDark = false,
  className = ''
}) => {
  return (
    <div className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${className}`}>
      <div className="max-w-3xl">
        {eyebrow ? <p className={`eyebrow ${onDark ? 'eyebrow-on-dark' : ''}`}>{eyebrow}</p> : null}
        <h2
          className={`display display-lg ${eyebrow ? 'mt-5' : ''} ${onDark ? 'text-white' : 'text-body'}`}
        >
          {title}
        </h2>
        {description ? (
          <p className={`mt-5 max-w-2xl text-[15px] leading-7 ${onDark ? 'text-white/60' : 'muted'}`}>
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
};

export default SectionHeading;
