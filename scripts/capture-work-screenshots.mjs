#!/usr/bin/env node
/**
 * Capture above-the-fold desktop and mobile screenshots of client sites.
 * Writes WebP files under public/images/work/<slug>/ and a typed manifest.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const targets = [
  { slug: 'enso-mma', url: 'https://ensomma.com', host: 'ensomma.com' },
  { slug: '101-jiu-jitsu-kickboxing', url: 'https://101jiujitsugoleta.com', host: '101jiujitsugoleta.com' },
  { slug: 'donahue-inspection', url: 'https://www.donahueinspections.com/', host: 'donahueinspections.com' },
  { slug: 'mission-sanitation', url: 'https://missionsanitation.net', host: 'missionsanitation.net' },
  { slug: 'montecito-electric', url: 'https://montecito-electric.vercel.app', host: 'montecito-electric.vercel.app' },
  { slug: 'junk-dogs', url: 'https://www.junkdogss.com/', host: 'junkdogss.com' },
  { slug: 'royal-latin-dance-cup', url: 'https://www.royallatindancecup.com/', host: 'royallatindancecup.com' },
  { slug: 'glow-installations', url: 'https://www.glowinstallations.com/', host: 'glowinstallations.com' },
  { slug: 'eagle-demolition', url: 'https://www.eagledemolition.com/', host: 'eagledemolition.com' },
  { slug: 'mastercraft-motors', url: 'https://mastercraftmotors.com/', host: 'mastercraftmotors.com' },
  { slug: 'the-tint-factory', url: 'https://autotintfactory.com/', host: 'autotintfactory.com' },
  { slug: 'happys-collision-center', url: 'https://www.happyscollisioncenter.com/', host: 'happyscollisioncenter.com' },
  { slug: 'bright-delivery-and-install', url: 'https://brightdeliveryandinstall.com/', host: 'brightdeliveryandinstall.com' },
  { slug: 'paragon-jiu-jitsu', url: 'https://paragonbjj.com/santa-barbara/', host: 'paragonbjj.com' },
  { slug: 'montecito-executive', url: 'https://montecitoexecutive.com/', host: 'montecitoexecutive.com' },
];

const fredsExisting = {
  slug: 'freds-upholstery',
  host: 'fredsupholstery.com',
  desktop: 'public/images/case-studies/freds-upholstery/site/desktop-home.webp',
  mobile: 'public/images/case-studies/freds-upholstery/site/mobile-home.webp',
};

function altFor(host, frame) {
  const view = frame === 'desktop' ? 'desktop browser' : 'phone';
  return `Homepage of ${host} on a ${view}, above the fold.`;
}

async function writeWebp(input, dest, width) {
  const image = sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality: 76 });
  const info = await image.toFile(dest);
  return { width: info.width, height: info.height };
}

async function captureLive(browser, target) {
  const dir = join(root, 'public/images/work', target.slug);
  mkdirSync(dir, { recursive: true });
  const shots = {};

  for (const frame of ['desktop', 'mobile']) {
    const viewport = frame === 'desktop' ? { width: 1440, height: 900 } : { width: 390, height: 844 };
    const page = await browser.newPage({
      viewport,
      deviceScaleFactor: frame === 'desktop' ? 1 : 2,
      userAgent:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    });
    try {
      await page.goto(target.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await page.waitForTimeout(1800);
      const buffer = await page.screenshot({ type: 'png' });
      const file = frame === 'desktop' ? 'desktop.webp' : 'mobile.webp';
      const dest = join(dir, file);
      const size = await writeWebp(buffer, dest, frame === 'desktop' ? 1440 : 780);
      shots[frame] = {
        src: `/images/work/${target.slug}/${file}`,
        width: size.width,
        height: size.height,
        alt: altFor(target.host, frame),
        caption:
          frame === 'desktop'
            ? `Homepage of ${target.host}, above the fold.`
            : `Homepage of ${target.host} on a phone.`,
        url: target.host,
      };
      console.log(`ok ${target.slug} ${frame} ${size.width}x${size.height}`);
    } finally {
      await page.close();
    }
  }

  return shots;
}

async function copyFreds() {
  const dir = join(root, 'public/images/work', fredsExisting.slug);
  mkdirSync(dir, { recursive: true });
  const shots = {};
  for (const frame of ['desktop', 'mobile']) {
    const source = join(root, frame === 'desktop' ? fredsExisting.desktop : fredsExisting.mobile);
    const file = frame === 'desktop' ? 'desktop.webp' : 'mobile.webp';
    const dest = join(dir, file);
    const size = await writeWebp(source, dest, frame === 'desktop' ? 1440 : 780);
    shots[frame] = {
      src: `/images/work/${fredsExisting.slug}/${file}`,
      width: size.width,
      height: size.height,
      alt: altFor(fredsExisting.host, frame),
      caption:
        frame === 'desktop'
          ? `Homepage of ${fredsExisting.host}, above the fold.`
          : `Homepage of ${fredsExisting.host} on a phone.`,
      url: fredsExisting.host,
    };
    console.log(`ok ${fredsExisting.slug} ${frame} ${size.width}x${size.height} (existing)`);
  }
  return shots;
}

function emit(manifest) {
  const body = `// Generated by scripts/capture-work-screenshots.mjs. Do not edit by hand.
export type WorkShot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  url: string;
};

export type WorkShots = {
  desktop?: WorkShot;
  mobile?: WorkShot;
};

export const workShots: Record<string, WorkShots> = ${JSON.stringify(manifest, null, 2)};
`;
  const dest = join(root, 'data/workShots.ts');
  writeFileSync(dest, body);
  console.log(`wrote ${dest}`);
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const manifest = {};
  const failures = [];
  try {
    manifest[fredsExisting.slug] = await copyFreds();
    for (const target of targets) {
      try {
        manifest[target.slug] = await captureLive(browser, target);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        failures.push({ slug: target.slug, url: target.url, message });
        console.error(`FAIL ${target.slug}: ${message}`);
      }
    }
  } finally {
    await browser.close();
  }
  emit(manifest);
  writeFileSync(
    join(root, 'data/workShots.failures.json'),
    `${JSON.stringify(failures, null, 2)}\n`,
  );
  if (failures.length) {
    console.error(`${failures.length} captures failed`);
    process.exitCode = 1;
  }
}

main();
