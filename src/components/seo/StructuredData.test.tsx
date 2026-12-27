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
