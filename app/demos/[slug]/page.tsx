import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllDemoSlugs, getDemo } from '@/data/demos';
import type { DemoSlug } from '@/data/demos';
import { AmbiancePage } from '@/components/demos/ambiance/AmbiancePage';
import { GRuizPage } from '@/components/demos/g-ruiz/GRuizPage';
import { HollisterPage } from '@/components/demos/hollister/HollisterPage';
import { ImperialPage } from '@/components/demos/imperial/ImperialPage';
import { LilysPage } from '@/components/demos/lilys/LilysPage';
import { NeighborTimsPage } from '@/components/demos/neighbor-tims/NeighborTimsPage';
import { RiverasPage } from '@/components/demos/riveras/RiverasPage';
import { RoundinThirdPage } from '@/components/demos/roundin-third/RoundinThirdPage';
import { StPaulPage } from '@/components/demos/st-paul/StPaulPage';
import { AirportPage } from '@/components/demos/airport/AirportPage';
import { AtlasPage } from '@/components/demos/atlas/AtlasPage';
import { EconomyPage } from '@/components/demos/economy/EconomyPage';
import { FairviewMotorsPage } from '@/components/demos/fairview-motors/FairviewMotorsPage';
import { FernandosPage } from '@/components/demos/fernandos/FernandosPage';
import { HiensPage } from '@/components/demos/hiens/HiensPage';
import { KamilasPage } from '@/components/demos/kamilas/KamilasPage';
import { CoastalPage } from '@/components/demos/coastal/CoastalPage';
import { DimaurosPage } from '@/components/demos/dimauros/DimaurosPage';
import { DomingosPage } from '@/components/demos/domingos/DomingosPage';
import { FairviewPage } from '@/components/demos/fairview/FairviewPage';
import { GoletaBakeryPage } from '@/components/demos/goleta-bakery/GoletaBakeryPage';
import { JaviersPage } from '@/components/demos/javiers/JaviersPage';
import { JewelryMartPage } from '@/components/demos/jewelry-mart/JewelryMartPage';
import { LaGuerreritaPage } from '@/components/demos/la-guerrerita/LaGuerreritaPage';
import { MarysPage } from '@/components/demos/marys/MarysPage';
import { MayaPage } from '@/components/demos/maya/MayaPage';
import { OceanNailsPage } from '@/components/demos/ocean-nails/OceanNailsPage';
import { PrecisionPage } from '@/components/demos/precision/PrecisionPage';
import { ShearEnvyPage } from '@/components/demos/shear-envy/ShearEnvyPage';
import { StarNailsPage } from '@/components/demos/star-nails/StarNailsPage';

import { NoSitePage } from '@/components/demos/nosite/NoSitePage';
import { ExternalDemoPage } from '@/components/demos/external/ExternalDemoPage';

type PageProps = {
  params: Promise<{ slug: string }>;
};

const FONT_LINKS: Record<DemoSlug, string> = {
  'the-palms-barber-shop':
    'https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Inter:wght@400;500;600;700&display=swap',
  'shanghai-restaurant':
    'https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Work+Sans:wght@400;500;600;700&display=swap',
  'taqueria-el-buen-gusto':
    'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&display=swap',
  'goleta-radiator-auto-repair':
    'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&display=swap',
  'uptown-barber-shop':
    'https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Inter:wght@400;500;600;700&display=swap',
  'urban-statement-salon':
    'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500&family=DM+Sans:wght@400;500;600;700&display=swap',
  'stape-cycles':
    'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap',
  'barber-inc':
    'https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Inter:wght@400;500;600;700&display=swap',
  'kim-nails-spa':
    'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=DM+Sans:wght@400;500;600;700&display=swap',
  'mesa-barber-shop':
    'https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Inter:wght@400;500;600;700&display=swap',
  'de-la-vina-barbers':
    'https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Inter:wght@400;500;600;700&display=swap',
  'caseys-garage-discount-smog':
    'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&display=swap',
  'saigon-noodle-house':
    'https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Work+Sans:wght@400;500;600;700&display=swap',
  'sushi-tyme':
    'https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Work+Sans:wght@400;500;600;700&display=swap',
  'tacos-pipeye':
    'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&display=swap',
  'la-arcada-barber-shop':
    'https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Inter:wght@400;500;600;700&display=swap',
  'alphonsos-transmission':
    'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&display=swap',
  'westcoast-automotive':
    'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&display=swap',
  'simply-automotive':
    'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&display=swap',
  'gonzos-small-engine-repair':
    'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&display=swap',
  'filix-tires':
    'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&display=swap',
  'anacapa-auto-body-paint':
    'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&display=swap',
  'rainbow-nails':
    'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=DM+Sans:wght@400;500;600;700&display=swap',
  'amigos-haircutting':
    'https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Inter:wght@400;500;600;700&display=swap',
  'sheepskin-trading-post':
    'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Instrument+Sans:wght@400;500;600;700&display=swap',
  'bobs-canvas-shop':
    'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Instrument+Sans:wght@400;500;600;700&display=swap',
  'milpas-taqueria':
    'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&display=swap',
  'today-nails':
    'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=DM+Sans:wght@400;500;600;700&display=swap',
  // External embed: fonts load inside the iframe host, not this shell.
  'qf-and-supplies': '',
  'gizzmovest': '',

  'dimauros-independent-honda-acura-repair':
    'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,500;62..125,700;62..125,800&family=IBM+Plex+Mono:wght@400;600&display=swap',
  'coastal-dentistry':
    'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&family=Instrument+Sans:wght@400;500;600&display=swap',
  'precision-motorcycle-service':
    'https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800&family=Barlow:wght@400;500;600;700&display=swap',
  'javiers-old-town-garage':
    'https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap',
  'shear-envy':
    'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;0,6..96,600;0,6..96,700;1,6..96,400;1,6..96,500;1,6..96,600;1,6..96,700&family=Manrope:wght@400;500;600;700&display=swap',
  'la-guerrerita':
    'https://fonts.googleapis.com/css2?family=Shrikhand&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&display=swap',
  'fairview-mattress-furniture':
    'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,300..600,0..100,0..1;1,9..144,300..600,0..100,0..1&family=Instrument+Sans:wght@400;500;600;700&display=swap',
  'domingos-cafe':
    'https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@500;700;800&family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,700;0,9..144,900;1,9..144,500;1,9..144,700&family=Yellowtail&family=Work+Sans:wght@400;500;600&display=swap',
  'goleta-bakery':
    'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,500;12..96,75..100,700;12..96,75..100,800&family=Instrument+Serif:ital@0;1&family=DM+Mono:wght@500&display=swap',
  'jewelry-mart':
    'https://fonts.googleapis.com/css2?family=Marcellus&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Jost:wght@400;500;600&display=swap',
  'marys-beauty-center':
    'https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Questrial&family=Figtree:wght@400;500;600;700&display=swap',
  'maya-income-tax-co':
    'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,500;0,6..72,700;1,6..72,500&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap',
  'ocean-nails-spa':
    'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;0,6..96,700;1,6..96,400;1,6..96,500&family=Manrope:wght@400;500;600;700;800&display=swap',
  'star-nails-spa':
    'https://fonts.googleapis.com/css2?family=Coustard:wght@400;900&family=Figtree:wght@400;500;600;700;800&family=DM+Mono:wght@500&display=swap',
  'ambiance-nail-care-services':
    'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Source+Sans+3:wght@600&family=Instrument+Sans:wght@400;500;600;700&display=swap',

  'fernandos-smog-check':
    'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700&display=swap',
  'airport-motors':
    'https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Libre+Franklin:wght@400;500;600;700;800&display=swap',
  'atlas-muffler-brakes':
    'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..900&family=Chivo+Mono:wght@400;500;600&display=swap',
  'fairview-motors-brakes-alignment':
    'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap',
  'economy-muffler-brake':
    'https://fonts.googleapis.com/css2?family=Titan+One&family=Karla:wght@400;500;600;700;800&display=swap',
  'kamilas-garage':
    'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700;800&display=swap',
  'hiens-auto-repair':
    'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..600&family=Work+Sans:wght@400;500;600&display=swap',

  'st-paul-cleaners-laundry-tailoring':
    'https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Courier+Prime:wght@400;700&family=Karla:wght@400;500;700&display=swap',
  'g-ruiz-income-tax':
    'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700&display=swap',
  'riveras-appliance-warehouse':
    'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Space+Mono:wght@400;700&display=swap',
  'the-imperial':
    'https://fonts.googleapis.com/css2?family=Yellowtail&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Josefin+Sans:wght@400;600&display=swap',
  'hollister-barbershop':
    'https://fonts.googleapis.com/css2?family=Ultra&family=Barlow:wght@400;500;600&family=Barlow+Condensed:wght@500;600;700&display=swap',
  'lilys-nail-spa':
    'https://fonts.googleapis.com/css2?family=Young+Serif&family=Figtree:wght@400;500;600&display=swap',
  'neighbor-tims-bbq':
    'https://fonts.googleapis.com/css2?family=Bowlby+One+SC&family=Caveat:wght@600;700&family=Work+Sans:wght@400;500;600&display=swap',
  'roundin-third-sports-bar':
    'https://fonts.googleapis.com/css2?family=Graduate&family=Saira+Extra+Condensed:wght@800&family=Archivo:wght@400;600&display=swap',
};

export function generateStaticParams() {
  return getAllDemoSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo) {
    return { robots: { index: false, follow: false } };
  }

  return {
    title: { absolute: demo.title },
    description: demo.description,
    robots: { index: false, follow: false },
  };
}

export default async function DemoSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo) notFound();

  const fontHref = FONT_LINKS[demo.slug];

  let page;
  switch (demo.slug) {
    case 'dimauros-independent-honda-acura-repair':
      page = <DimaurosPage demo={demo} />;
      break;
    case 'coastal-dentistry':
      page = <CoastalPage demo={demo} />;
      break;
    case 'precision-motorcycle-service':
      page = <PrecisionPage demo={demo} />;
      break;
    case 'javiers-old-town-garage':
      page = <JaviersPage demo={demo} />;
      break;
    case 'shear-envy':
      page = <ShearEnvyPage demo={demo} />;
      break;
    case 'la-guerrerita':
      page = <LaGuerreritaPage demo={demo} />;
      break;
    case 'fairview-mattress-furniture':
      page = <FairviewPage demo={demo} />;
      break;
    case 'domingos-cafe':
      page = <DomingosPage demo={demo} />;
      break;
    case 'the-palms-barber-shop':
    case 'shanghai-restaurant':
    case 'taqueria-el-buen-gusto':
    case 'goleta-radiator-auto-repair':
    case 'uptown-barber-shop':
    case 'urban-statement-salon':
    case 'stape-cycles':
    case 'barber-inc':
    case 'kim-nails-spa':
    case 'mesa-barber-shop':
    case 'de-la-vina-barbers':
    case 'caseys-garage-discount-smog':
    case 'saigon-noodle-house':
    case 'sushi-tyme':
    case 'tacos-pipeye':
    case 'la-arcada-barber-shop':
    case 'alphonsos-transmission':
    case 'westcoast-automotive':
    case 'simply-automotive':
    case 'gonzos-small-engine-repair':
    case 'filix-tires':
    case 'anacapa-auto-body-paint':
    case 'rainbow-nails':
    case 'amigos-haircutting':
    case 'sheepskin-trading-post':
    case 'bobs-canvas-shop':
    case 'milpas-taqueria':
    case 'today-nails':
      page = <NoSitePage demo={demo} />;
      break;
    case 'goleta-bakery':
      page = <GoletaBakeryPage demo={demo} />;
      break;
    case 'jewelry-mart':
      page = <JewelryMartPage demo={demo} />;
      break;
    case 'marys-beauty-center':
      page = <MarysPage demo={demo} />;
      break;
    case 'maya-income-tax-co':
      page = <MayaPage demo={demo} />;
      break;
    case 'ocean-nails-spa':
      page = <OceanNailsPage demo={demo} />;
      break;
    case 'star-nails-spa':
      page = <StarNailsPage demo={demo} />;
      break;
    case 'ambiance-nail-care-services':
      page = <AmbiancePage demo={demo} />;
      break;
    case 'fernandos-smog-check':
      page = <FernandosPage demo={demo} />;
      break;
    case 'airport-motors':
      page = <AirportPage demo={demo} />;
      break;
    case 'atlas-muffler-brakes':
      page = <AtlasPage demo={demo} />;
      break;
    case 'fairview-motors-brakes-alignment':
      page = <FairviewMotorsPage demo={demo} />;
      break;
    case 'economy-muffler-brake':
      page = <EconomyPage demo={demo} />;
      break;
    case 'kamilas-garage':
      page = <KamilasPage demo={demo} />;
      break;
    case 'hiens-auto-repair':
      page = <HiensPage demo={demo} />;
      break;
    case 'st-paul-cleaners-laundry-tailoring':
      page = <StPaulPage demo={demo} />;
      break;
    case 'g-ruiz-income-tax':
      page = <GRuizPage demo={demo} />;
      break;
    case 'riveras-appliance-warehouse':
      page = <RiverasPage demo={demo} />;
      break;
    case 'the-imperial':
      page = <ImperialPage demo={demo} />;
      break;
    case 'hollister-barbershop':
      page = <HollisterPage demo={demo} />;
      break;
    case 'lilys-nail-spa':
      page = <LilysPage demo={demo} />;
      break;
    case 'neighbor-tims-bbq':
      page = <NeighborTimsPage demo={demo} />;
      break;
    case 'roundin-third-sports-bar':
      page = <RoundinThirdPage demo={demo} />;
      break;
    case 'qf-and-supplies':
      page = <ExternalDemoPage demo={demo} />;
      break;
    case 'gizzmovest':
      // Static files at /demos/gizzmovest (see next.config.ts and
      // cloudflare-worker.ts). Already a client, so no preview claim bar.
      // This case stays so the slug switch stays exhaustive.
      notFound();
    default: {
      const _exhaustive: never = demo.slug;
      void _exhaustive;
      notFound();
    }
  }

  return (
    <>
      {fontHref ? (
        <>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="anonymous"
          />
          <link rel="stylesheet" href={fontHref} />
        </>
      ) : null}
      {page}
    </>
  );
}
