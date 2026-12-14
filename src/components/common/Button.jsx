import ArrowIcon from './ArrowIcon';

export default function Button({ children, variant = 'light', href = '#contact', className = '' }) {
  return <a className={`btn-elithad btn-${variant} ${className}`} href={href}>{children}<ArrowIcon /></a>;
}
