import React from 'react';

interface GeometricMarkProps {
  variant: 'identity' | 'digital' | 'consulting' | 'editorial';
}

export const GeometricMark: React.FC<GeometricMarkProps> = ({variant}) => {
  switch (variant) {
    case 'identity':
      return (
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect x="1" y="1" width="34" height="34" stroke="#0B0B0B" strokeWidth="1.5" />
          <circle cx="18" cy="18" r="9" fill="#D92B1E" />
        </svg>
      );
    case 'digital':
      return (
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect x="1" y="1" width="16" height="34" stroke="#0B0B0B" strokeWidth="1.5" />
          <rect x="19" y="1" width="16" height="16" fill="#1546A0" />
          <rect x="19" y="19" width="16" height="16" stroke="#0B0B0B" strokeWidth="1.5" />
        </svg>
      );
    case 'consulting':
      return (
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <polygon points="1,35 18,2 35,35" stroke="#0B0B0B" strokeWidth="1.5" fill="none" />
          <circle cx="18" cy="24" r="4.5" fill="#E5A912" />
        </svg>
      );
    case 'editorial':
      return (
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path d="M1 35C1 16.222 16.222 1 35 1V35H1Z" stroke="#0B0B0B" strokeWidth="1.5" />
          <rect x="23" y="23" width="12" height="12" fill="#0B0B0B" />
        </svg>
      );
  }
};
