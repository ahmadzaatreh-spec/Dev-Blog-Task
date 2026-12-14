import coverImageStyles from "./CoverImage.module.css";
import Image from 'next/image';
export default function CoverImage({ src, alt, detail = false, eager = false }: { src: string; alt: string; detail?: boolean; eager?: boolean }) {
  return <Image src={src || '/placeholder.svg'} alt={alt} fill sizes={detail ? '(max-width: 767px) 100vw, 800px' : '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 320px'} loading={eager ? 'eager' : 'lazy'} className={coverImageStyles["cover-image"]} />;
}
