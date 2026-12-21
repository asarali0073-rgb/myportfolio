import Image from 'next/image';
import Link from 'next/link';

export default function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link className="brand" href="/" aria-label="ASAR home" onClick={onClick}>
      <Image src="/icon.svg" width={36} height={33} alt="" unoptimized />
      <span>ASAR<b>.</b></span>
    </Link>
  );
}
