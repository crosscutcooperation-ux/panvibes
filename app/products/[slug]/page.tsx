import { moringaSpecification } from '@/lib/moringa';
import Link from '@/components/SiteLink';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import StructuredData from '@/components/StructuredData';
import { BuyerFaqs } from '@/components/ProcurementContent';
import { exportProducts } from '@/lib/export-products';
import { breadcrumbSchema, organizationId, pageMetadata, siteUrl } from '@/lib/seo';
import { enquiryContact } from '@/lib/enquiry-contact';
import EnquiryButton from '@/components/EnquiryButton';
import { buyerSearchContent } from '@/lib/buyer-search-content';
import QualityCoaCards from '@/components/QualityCoaCards';
import TrackedContactLink from '@/components/TrackedContactLink';
import CertificationBadges from '@/components/CertificationBadges';
import { productLandings } from '@/lib/product-landing';
import landingImages from '@/lib/product-landing-images.json';
import { shippingCoverage } from '@/lib/shipping';

const gingerSpecification = [
  ['Forms', 'Whole / Flakes / Powder'],
  ['Grades', 'Conventional / IPM / Organic'],
  ['Origin', 'India'],
  ['Moisture', '7.20%'],
  ['Total Ash', '4.50%'],
  ['Volatile Oil', '2.03%'],
  ['Acid-insoluble Ash', '0.65%'],
  ['Water-soluble Ash', '2.28%'],
  ['Total Plate Count', '<100000'],
  ['Yeast & Mould', '<500'],
  ['E. coli', 'Negative / 25g'],
  ['Salmonella', 'Absent / 25g'],
  ['GMO / allergens', 'Free from GMO; no allergens'],
  ['Shelf life', '24 months'],
  ['MOQ', '50 kg'],
  ['Incoterms', 'FOB / CIF / DDP'],
  ['Packaging', 'Bulk / custom'],
];

const makhanaSpecification = [
  ['Sizes', '4 / 4+ / 5 / 5+ / 6 / 6+'],
  ['Selection', 'Hand-picked / Non-hand-picked'],
  ['MOQ', '50 kg'],
  ['Incoterms', 'FOB / CIF / DDP'],
  ['Packaging', 'Bulk / custom'],
];

export function generateStaticParams() { return exportProducts.map(product => ({ slug: product.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = exportProducts.find(item => item.slug === slug);
  if (!product) notFound();
  if (slug === 'moringa') {
    const title = 'Moringa Leaf Powder Exporter & Bulk Supplier India | PanVibes Exim';
    const metadata = pageMetadata(product.title, product.description, '/products/moringa');
    return { ...metadata, title: { absolute: title }, openGraph: { ...metadata.openGraph, title }, twitter: { ...metadata.twitter, title } };
  }
  return pageMetadata(buyerSearchContent[slug]?.title || product.title, product.description, `/products/${slug}`);
}

export default async function ExportProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = exportProducts.find(item => item.slug === slug);
  if (!product) notFound();
  const buyer = buyerSearchContent[slug];
  const landing = productLandings[slug];
  const heroImages = landingImages[slug as keyof typeof landingImages];
  return <PageShell><main className="buyer-main buyer-page buyer-product-page">
    <nav className="buyer-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/products">Products</Link><span>/</span><span>{product.name}</span></nav>
    <section className={`buyer-hero${landing ? " product-landing-hero" : ""}`}><div><p className="buyer-eyebrow">India-based B2B ingredient sourcing</p><h1>{landing ? landing.headline : <>{buyer?.heading || product.name}<br /><span>{buyer?.subheading || 'For bulk buyers.'}</span></>}</h1><p className="buyer-intro">{landing ? `FSSAI, APEDA & Spice Board certified · COA with every lot · MOQ ${landing.moq} kg · Serving buyers worldwide` : product.intro}</p>{landing && <CertificationBadges/>}<div className="buyer-actions"><EnquiryButton className="buyer-button buyer-button-primary" product={product.name} purpose={landing ? "Evaluation sample & quotation" : "Bulk quotation"}>{landing ? "Request Sample + Quote" : "Request a Bulk Quote"} ↗</EnquiryButton><EnquiryButton className="buyer-button" product={product.name} purpose="COA and specifications">Get COA &amp; Specifications ↗</EnquiryButton>{!landing && <EnquiryButton className="buyer-button" product={product.name} purpose="Sample request">Request a Sample ↗</EnquiryButton>}</div></div><div className="buyer-hero-photo"><picture>{heroImages && <source media="(max-width:991px)" srcSet={heroImages.mobile}/>}<Image src={heroImages?.desktop || `/images/${product.image}`} alt={product.name} fill sizes="(max-width:991px) 100vw, 45vw" unoptimized={!!heroImages} quality={75} loading="eager" fetchPriority="high" /></picture></div></section>
    {slug==='fruit-powders' && <section className="buyer-section buyer-panel"><h2>Looking specifically for banana powder?</h2><p>This category overview covers the only fruit powder currently listed. Use the dedicated product page for banana powder applications, buying requirements, sample enquiries and specifications.</p><div className="buyer-resource-links"><Link href="/products/banana-powder">Banana powder bulk sourcing from India ↗</Link></div></section>}
    {buyer && <section className="buyer-section" aria-labelledby="buying-options-title"><p className="buyer-eyebrow">Compare your sourcing options</p><h2 id="buying-options-title">Choose {product.name.toLowerCase()} for your process.</h2><div className="buyer-table-scroll"><table className="buyer-spec-table"><caption>Listed options support a sourcing discussion. Agree the specification and availability before ordering.</caption><thead><tr><th scope="col">Option</th><th scope="col">Buying context</th><th scope="col">What to confirm</th></tr></thead><tbody>{buyer.options.map(option=><tr key={option.name}><th scope="row">{option.name}</th><td>{option.use}</td><td>{option.confirm}</td></tr>)}</tbody></table></div></section>}
    <section className="buyer-section"><p className="buyer-eyebrow">Product overview</p><h2>Build your sourcing brief.</h2><dl className="buyer-facts">
      <div><dt>Origin</dt><dd>{product.origin || "India"}</dd></div><div><dt>Forms / options</dt><dd>{product.forms.join(' / ')}</dd></div>
      <div><dt>Grades / selection</dt><dd>{product.grades.join(' / ')}</dd></div><div><dt>Buyer profiles</dt><dd>{product.buyers}</dd></div>
      <div><dt>Packaging &amp; MOQ</dt><dd>{slug === 'moringa' ? 'MOQ 25 kg. Packing: 25 kg bags. Shelf life: 1 year.' : 'MOQ 50 kg. Bulk or custom packaging; packing sizes and lead time confirmed in the quotation.'}</dd></div><div><dt>Testing &amp; documentation</dt><dd>Request the relevant specification, COA and laboratory reports. Availability and product or lot coverage are confirmed on enquiry.</dd></div>
    </dl></section>
    <section className="buyer-section buyer-columns"><div><p className="buyer-eyebrow">Choosing your product</p><h2>Buy to a specification.</h2><p>{product.buyingGuide}</p><div className="buyer-resource-links"><Link href="/quality">Quality &amp; testing guide ↗</Link></div></div><div className="buyer-panel"><h3>Applications to discuss</h3><ul>{product.applications.map(item => <li key={item}>{item}</li>)}</ul><h3>Include in your enquiry</h3><ul>{product.request.map(item => <li key={item}>{item}</li>)}</ul></div></section>
    {(slug === 'ginger' || slug === 'makhana' || slug === 'moringa') && <section className="buyer-section"><p className="buyer-eyebrow">Laboratory summary</p><h2>Review representative test results.</h2><QualityCoaCards only={slug}/></section>}
    {(slug === 'ginger' || slug === 'makhana' || slug === 'moringa') && <section className="buyer-section"><p className="buyer-eyebrow">PanVibes specification</p><h2>{slug === 'moringa' ? 'Moringa Leaf Powder specification sheet.' : slug === 'ginger' ? 'Ginger specification sheet.' : 'Makhana specification summary.'}</h2><div className="buyer-table-scroll"><table className="buyer-spec-table"><caption>PanVibes specification sheet. This is not a laboratory COA. Full lab COA available on request.</caption><tbody>{(slug === 'moringa' ? moringaSpecification : slug === 'ginger' ? gingerSpecification : makhanaSpecification).map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div></section>}
    <section className="buyer-section"><p className="buyer-eyebrow">Technical review</p><h2>Request the details that matter.</h2><table className="buyer-spec-table"><caption>Acceptance limits are agreed against your requirement. Numeric specifications and certificates are supplied for review, rather than assumed.</caption><tbody>{[
      ['Appearance, colour & aroma', 'Request the product-specific description and sample criteria.'], ['Moisture & particle size', 'Specify required limits and mesh size where applicable.'], ['Microbiology', 'Share the limits and test methods required by your buyer or application.'], ['Heavy metals & pesticide residues', 'Request applicable reports and agree destination-market criteria.'], ['Aflatoxin & other parameters', 'Confirm applicability to the product and your procurement specification.'], ['Shelf life, storage & packaging', 'Request confirmed product-specific information before ordering.'],
    ].map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></section>
    <section className="buyer-section buyer-panel"><p className="buyer-eyebrow">Serving buyers worldwide</p><h2>From your brief to an export plan.</h2><p>{shippingCoverage} Share your delivery country, quantity, required date and documentation needs. Our team reviews product availability, packing, sample requests and logistics before confirming commercial terms.</p><div className="buyer-actions"><Link className="buyer-button" href="/export-from-india">Explore packaging &amp; export ↗</Link><TrackedContactLink className="buyer-button" href={`https://wa.me/${enquiryContact.phone}?text=${encodeURIComponent(`Hi, I'd like a quote for ${product.name}`)}`} target="_blank" rel="noreferrer">Talk to Export Sales ↗</TrackedContactLink></div></section>
    <section className="buyer-section buyer-panel"><h2>Prepare a comparable bulk quotation.</h2><p>Share your company, product form, grade, quantity, application, delivery city and country, packing preference and documentation requirements. Compare the same specification and freight scope when reviewing offers.</p><div className="buyer-resource-links"><Link href="/guides/bulk-ingredient-quotation-checklist">Bulk ingredient RFQ checklist ↗</Link>{slug==='ginger' && <Link href="/guides/ginger-powder-flakes-whole-buying-guide">Compare ginger powder, flakes and whole ginger ↗</Link>}</div></section>
    <BuyerFaqs faqs={[...product.faqs,...(buyer?.faqs || [])]} />
    <section className="buyer-section"><h2>Explore related ingredients.</h2><div className="buyer-resource-links">{exportProducts.filter(item => item.slug !== slug).map(item => <Link key={item.slug} href={`/products/${item.slug}`}>{item.name} ↗</Link>)}</div></section>
    <StructuredData data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Products', path: '/products' }, { name: product.name, path: `/products/${slug}` }])} />
    <StructuredData data={{ '@context': 'https://schema.org', '@type': 'Product', '@id': `${siteUrl}/products/${slug}#product`, name: product.name, description: product.intro, url: `${siteUrl}/products/${slug}`, image: `${siteUrl}/images/${product.image}`, category: 'B2B food ingredients', countryOfOrigin: product.origin ? undefined : { '@type': 'Country', name: 'India' }, additionalProperty: [{ '@type': 'PropertyValue', name: 'Forms', value: product.forms.join(', ') }, { '@type': 'PropertyValue', name: 'Grades / selection enquiries', value: product.grades.join(', ') }], subjectOf: { '@type': 'WebPage', url: `${siteUrl}/products/${slug}`, publisher: { '@id': organizationId } } }} />
  </main></PageShell>;
}
