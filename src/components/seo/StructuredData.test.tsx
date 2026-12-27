import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import StructuredData from './StructuredData';
import { formatSchemaPriceRange } from '@/lib/pricing';

const ORG_ID = 'https://thearmchairfuturist.com/#organization';
const PERSON_ID = 'https://thearmchairfuturist.com/#person';

describe('StructuredData entity graph', () => {
  const html = renderToStaticMarkup(<StructuredData />);
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const roots = Array.from(doc.querySelectorAll('script[type="application/ld+json"]')).map((s) => JSON.parse(s.textContent || '{}'));

  it('emits ONE unified business entity node under #organization (no duplicate ProfessionalService or Organization)', () => {
    const businessRoots = roots.filter((n) => {
      const types = Array.isArray(n['@type']) ? n['@type'] : [n['@type']];
      return types.includes('Organization') || types.includes('ProfessionalService');
    });
    expect(businessRoots).toHaveLength(1);
    const org = businessRoots[0];
    expect(org['@id']).toBe(ORG_ID);
    expect(org['@type']).toEqual(expect.arrayContaining(['Organization', 'ProfessionalService']));
    expect(org.name).toBe('The Armchair Futurist');
    expect(org.logo.width).toBe(800);
    expect(org.logo.height).toBe(800);
    expect(org.priceRange).toBe(formatSchemaPriceRange());
    expect(org.priceRange).toBe('$100 - $5,000');
    expect(org.potentialAction['@type']).toBe('ReserveAction');
    expect(org.hasOfferCatalog.itemListElement.length).toBeGreaterThan(5);
    expect(org.sameAs).toContain('https://www.linkedin.com/in/alex-myers-34572a10/');
    expect(org.sameAs).toContain('https://armchairfuturist.substack.com/');
  });

  it('emits truthful OfferCatalog prices: 8-Week Program and DWY Plus included, range offers carry no scalar price', () => {
    const org = roots.find((n) => n['@id'] === ORG_ID);
    const offers = org.hasOfferCatalog.itemListElement;
    const byName = (name: string) => offers.filter((o: { itemOffered?: { name?: string } }) => o.itemOffered?.name === name);
    expect(byName('AI Self-Sufficiency Program')).toHaveLength(1);
    expect(byName('AI Self-Sufficiency Program')[0].price).toBe('2497');
    expect(byName('AI Self-Sufficiency Program')[0].priceCurrency).toBe('USD');
    expect(byName('Done-With-You AI Implementation, Monthly (Core)')).toHaveLength(1);
    expect(byName('Done-With-You AI Implementation, Monthly (Plus)')).toHaveLength(1);
    for (const offer of offers) {
      if (offer.itemOffered?.name === 'Executive Roundtables & Workshops') {
        // Unpriced in pricing.ts (quote via fit call): no invented price in schema.
        expect(offer.price).toBeUndefined();
        expect(offer.priceSpecification).toBeUndefined();
      } else {
        expect(offer.priceCurrency).toBe('USD');
        if (offer.priceSpecification) {
          expect(offer.price).toBeUndefined();
        } else {
          expect(typeof offer.price).toBe('string');
        }
      }
      expect(typeof offer.url).toBe('string');
    }
  });

  it('links Person, Organization and WebSite by matching @id references with no SI_SECRET artifacts', () => {
    const person = roots.find((n) => n['@id'] === PERSON_ID);
    const website = roots.find((n) => n['@type'] === 'WebSite');
    expect(person).toBeDefined();
    expect(website).toBeDefined();
    expect(person.worksFor['@id']).toBe(ORG_ID);
    expect(website.author['@id']).toBe(PERSON_ID);
    expect(person.hasCredential).toHaveLength(6);
    for (const c of person.hasCredential) {
      expect(typeof c.credentialCategory).toBe('string');
      expect(c.credentialCategory.length).toBeGreaterThan(0);
      expect(c.credentialCategory.startsWith('SI_SECRET')).toBe(false);
    }
  });
});
