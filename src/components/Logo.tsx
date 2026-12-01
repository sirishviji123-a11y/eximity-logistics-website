interface LogoProps {
  variant?: 'light' | 'dark';
}

export default function Logo({ variant = 'dark' }: LogoProps) {
  return (
    <a href="#home" className="group flex items-center" aria-label="EXIMITY LOGISTICS home">
      <span className={variant === 'light' ? 'rounded-md bg-white p-1' : ''}>
        <img
          src="/Eximity_Enterprises_Logo.png"
          alt="EXIMITY LOGISTICS"
          className="h-auto w-[164px] object-contain transition-transform duration-300 group-hover:scale-[1.02] sm:w-[186px]"
        />
      </span>
    </a>
  );
}
