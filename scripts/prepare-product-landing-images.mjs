import fs from 'node:fs';
import crypto from 'node:crypto';
import sharp from 'sharp';
import { exportProducts } from '../lib/export-products.ts';
import { productLandings } from '../lib/product-landing.ts';

const assets = {};
for (const product of exportProducts.filter(product => productLandings[product.slug])) {
  assets[product.slug] = {};
  for (const [size, width] of [['mobile', 640], ['desktop', 1280]]) {
    const bytes = await sharp(`public/images/${product.image}`).resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toBuffer();
    const hash = crypto.createHash('sha256').update(bytes).digest('hex').slice(0, 12);
    const url = `/images/products/landing-${product.slug}-${size}-${hash}.webp`;
    fs.writeFileSync(`public${url}`, bytes);
    assets[product.slug][size] = url;
  }
}
fs.writeFileSync('lib/product-landing-images.json', JSON.stringify(assets, null, 2) + '\n');
