import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

type ButtonLinkProps = {
  to: string;
  children: ReactNode;
  variant?: 'primary' | 'gold' | 'outline-light' | 'outline-dark' | 'text' | 'text-light';
  className?: string;
};

export function ButtonLink({
  to,
  children,
  variant = 'primary',
  className = '',
}: ButtonLinkProps) {
  const cls = `btn btn--${variant} ${className}`.trim();
  return (
    <Link to={to} className={cls}>
      <span>{children}</span>
      <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
    </Link>
  );
}
