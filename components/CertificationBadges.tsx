import Image from 'next/image';

const certifications = [
  ['fssai', 'FSSAI'], ['apeda', 'APEDA'], ['spice-board', 'Spices Board'],
  ['iso-22000', 'ISO 22000'], ['haccp', 'HACCP'], ['iso-9001', 'ISO 9001'],
];

export default function CertificationBadges() {
  return <div className="product-certifications" aria-label="Certifications and laboratory testing">
    <div className="product-certification-logos">{certifications.map(([file, name]) => <div key={file}><Image src={`/images/certifications/${file}.webp`} alt={`${name} certification`} width={72} height={48} unoptimized /><span>{name}</span></div>)}
      <div><Image src="/images/certifications/nabl.webp" alt="NABL laboratory accreditation" width={42} height={48} unoptimized /><span>NABL lab testing</span></div>
    </div>
  </div>;
}
