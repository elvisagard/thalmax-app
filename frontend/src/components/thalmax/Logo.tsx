import Image from "next/image";

type LogoProps = {
  light?: boolean;
};

export function Logo({ light = false }: LogoProps) {
  return (
    <div className="logo-lockup" aria-label="Thalmax Nurse Registry">
      <Image
        alt="Thalmax Nurse Registry"
        height={170}
        priority
        src="/images/brand/thalmax-mark.svg"
        width={184}
      />
      <span className={light ? "logo-text logo-light" : "logo-text"}>
        <span>THALMAX</span>
        <small>NURSE REGISTRY</small>
      </span>
    </div>
  );
}
