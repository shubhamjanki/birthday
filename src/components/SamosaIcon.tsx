import React from 'react';

interface SamosaIconProps {
  isActive: boolean;
  width?: number | string;
  height?: number | string;
  className?: string;
}

const SamosaIcon: React.FC<SamosaIconProps> = ({ isActive, width, height, className }) => {
  const imageStyle: React.CSSProperties = {
    filter: isActive ? 'none' : 'grayscale(100%) brightness(60%)',
    transition: 'filter 0.3s ease-in-out',
  };

  return (
    <img
      src="/momos.png"
      alt="Momo"
      width={width}
      height={height}
      className={className}
      style={imageStyle}
    />
  );
};

export default SamosaIcon;