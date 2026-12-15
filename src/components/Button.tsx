import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface BaseButtonProps {
  variant?: 'primary' | 'secondary' | 'hero-secondary';
  children: ReactNode;
  className?: string;
}

type LinkButtonProps = BaseButtonProps & {
  to: string;
  onClick?: () => void;
};

type ActionButtonProps = BaseButtonProps & {
  to?: undefined;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
};

const VARIANT_CLASSES: Record<NonNullable<BaseButtonProps['variant']>, string> = {
  primary:
    'bg-[#5B1822] text-[#FAF6F0] hover:bg-[#431018] border border-transparent shadow-[0_6px_18px_-6px_rgba(91,24,34,0.45)]',
  secondary:
    'bg-transparent text-[#261816] border border-[#261816]/25 hover:border-[#5B1822] hover:text-[#5B1822]',
  'hero-secondary':
    'bg-transparent text-[#FAF6F0]/90 hover:text-white border border-[#FAF6F0]/28 hover:border-[#FAF6F0]/60',
};

const SHARED_CLASSES =
  'inline-flex items-center justify-center gap-2.5 min-h-[42px] px-6 py-2.5 rounded-full text-sm font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-all duration-200 ease-out cursor-pointer';

export function EditorialButton(props: LinkButtonProps | ActionButtonProps) {
  const { variant = 'primary', children, className = '' } = props;
  const classes = `${SHARED_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`;

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      className={classes}
    >
      {children}
    </button>
  );
}
