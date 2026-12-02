'use client';
import { usePathname } from 'next/navigation';
import EnquiryButton from './EnquiryButton';
import { landingForPath } from '@/lib/product-landing';

export default function FloatingEnquiryButton() {
  const product = landingForPath(usePathname());
  return <EnquiryButton className={`enquiry-global-button${product ? ' product-quote-shortcut' : ''}`} product={product?.name} purpose={product ? 'Free sample & quotation' : undefined}>{product ? 'Get Free Sample + Quote' : 'Enquiry'} ↗</EnquiryButton>;
}
