import React from 'react';

type Tone = 'light' | 'soft' | 'dark' | 'charcoal' | 'red';
type Tag = 'div' | 'article' | 'section' | 'aside' | 'li';

interface BentoCardProps {
  children: React.ReactNode;
  tone?: Tone;
  interactive?: boolean;
  as?: Tag;
  className?: string;
  id?: string;
  ariaLabel?: string;
}

const toneClass: Record<Tone, string> = {
  light: '',
  soft: 'bento-soft',
  dark: 'bento-dark',
  charcoal: 'bento-charcoal',
  red: 'bento-red'
};

const BentoCard: React.FC<BentoCardProps> = ({
  children,
  tone = 'light',
  interactive = false,
  as = 'div',
  className = '',
  id,
  ariaLabel
}) => {
  const Tag = as;
  return (
    <Tag
      id={id}
      aria-label={ariaLabel}
      className={`bento ${toneClass[tone]} ${interactive ? 'bento-interactive' : ''} ${className}`}
    >
      {children}
    </Tag>
  );
};

export default BentoCard;
