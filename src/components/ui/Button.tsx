import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'quiet' | 'icon' | 'text' | 'chip';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  asChild?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'orbito-button orbito-button--primary',
  secondary: 'orbito-button orbito-button--secondary',
  quiet: 'orbito-button orbito-button--quiet',
  icon: 'orbito-button orbito-button--icon',
  text: 'orbito-button orbito-button--text',
  chip: 'orbito-button orbito-button--chip',
};

export const Button: React.FC<ButtonProps> = ({ variant = 'secondary', className = '', children, ...props }) => (
  <button className={`${variantClasses[variant]} ${className}`} {...props}>
    {children}
  </button>
);
