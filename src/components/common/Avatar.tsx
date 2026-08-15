import React, { useState } from 'react';

interface AvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  style?: React.CSSProperties;
}

const sizeMap = {
  sm: 28,
  md: 36,
  lg: 48,
  xl: 64,
};

export const Avatar: React.FC<AvatarProps> = ({ name, size = 'md', style }) => {
  const [imageError, setImageError] = useState(false);
  const pxSize = sizeMap[size];

  const getInitials = (n: string) => {
    return n
      .split(' ')
      .map((part) => part[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  if (imageError) {
    return (
      <div
        style={{
          width: `${pxSize}px`,
          height: `${pxSize}px`,
          borderRadius: '50%',
          backgroundColor: '#3B82F6',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: `${pxSize * 0.4}px`,
          fontWeight: 600,
          flexShrink: 0,
          ...style,
        }}
        title={name}
      >
        {getInitials(name)}
      </div>
    );
  }

  const seed = encodeURIComponent(name.split(' ')[0]);
  const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`;

  return (
    <img
      src={avatarUrl}
      alt={`${name} Avatar`}
      onError={() => setImageError(true)}
      style={{
        width: `${pxSize}px`,
        height: `${pxSize}px`,
        borderRadius: '50%',
        objectFit: 'cover',
        flexShrink: 0,
        ...style,
      }}
      title={name}
    />
  );
};
