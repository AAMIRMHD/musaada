
interface LogoProps {
  className?: string;
  light?: boolean;
}

export default function Logo({ className = 'h-8 w-auto', light = false }: LogoProps) {
  return (
    <img
      src="/logo.png"
      alt="Musaada Logo"
      className={className}
      style={light ? { filter: 'brightness(0) invert(1)' } : undefined}
      draggable="false"
    />
  );
}
