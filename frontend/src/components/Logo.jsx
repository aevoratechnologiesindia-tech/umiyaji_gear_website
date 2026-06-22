export default function Logo({ size = 'md' }) {
  const sizes = {
    xs: 'h-12 w-12',
    sm: 'h-[74px] w-[74px]',
    md: 'h-24 w-24',
    lg: 'h-32 w-32'
  };

  return (
    <img
      className={`${sizes[size]} shrink-0 object-contain drop-shadow-[0_8px_10px_rgba(37,43,139,0.14)]`}
      src="/images/gearbox/logo-original.png"
      alt="Umiyaji Gear Chakkar logo"
      loading="eager"
    />
  );
}
