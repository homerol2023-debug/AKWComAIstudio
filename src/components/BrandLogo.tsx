import {SITE_CONFIG} from '../data/site';

interface BrandLogoProps {
  size?: 'header' | 'lg';
  blendOnWhite?: boolean;
}

export function BrandLogo({size = 'header', blendOnWhite = false}: BrandLogoProps) {
  const dimensions = size === 'lg' ? 'h-14 w-[108px]' : 'h-12 w-[92px]';

  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden select-none ${dimensions}`}
      aria-hidden="false"
    >
      <img
        src={SITE_CONFIG.logo}
        alt="AKW Computers"
        referrerPolicy="no-referrer"
        className={`pointer-events-none absolute max-w-none ${
          blendOnWhite ? 'mix-blend-multiply' : ''
        }`}
        style={{
          width: '178.01%',
          height: '276.77%',
          left: '-29.84%',
          top: '-107.07%',
        }}
      />
    </span>
  );
}
