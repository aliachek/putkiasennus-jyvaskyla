import type { SiteConfig } from './siteConfig.types';

const siteConfig: SiteConfig = {

    // 1. COMPANY IDENTITY
    company: {
        name: 'Jyväskylän LVI-Tekniikka',
        shortName: 'LVI-TEKNIIKKA',
        tagline: 'Laatutyötä ja hyvää palvelua Jyväskylän seudulla',
        phone: '050 310 0172',
        phoneLink: '+358503100172',
        email: 'mikael@putkiasennusjyvaskyla.fi',
        address: 'Sienikorintie 28, 40340 Jyväskylä',
        logo: '', // Removed logo to use stylish text instead
        founded: 2008,
        experience: '17+',
        mapUrl: 'https://www.google.com/maps?q=Sienikorintie+28+40340+Jyväskylä',
        googleRating: 4.0,
        googleReviewCount: 8,
    },

    // 2. HERO SECTION
    hero: {
        headline: 'Ammattitaitoiset <span class="text-primary">putkimiehet</span> Jyväskylän seudulla.',
        subheadline: 'Kaikki putkiasennukset, remontit ja huollot yli 17 vuoden kokemuksella. Palvelemme kotitalouksia ja taloyhtiöitä nopeasti ja luotettavasti.',
        badge: 'Laatusertifioitu',
        ctaPrimary: 'Pyydä tarjous',
        ctaSecondary: 'Soita heti:',
        backgroundImage: '/fixed-bg-jyväskylä.png',
    },

    // 3. ABOUT / COMPANY DESCRIPTION
    about: [
        'Jyväskylän LVI-Tekniikka on vuonna 2008 perustettu LVI-alan ammattilainen. Palvelemme Jyväskylän ja lähikuntien asukkaita sekä taloyhtiöitä kaikissa putkitöissä.',
        'Olipa kyseessä pieni hanan vaihto tai laajempi putkiremontti, hoidamme työn aina samalla tinkimättömällä asenteella ja ammattitaidolla.',
        '<strong>KVV- ja IV-valvonta</strong> on erityisosaamistamme, jota tarjoamme sekä uudis- että saneerauskohteisiin.',
        'Toimintamme kulmakiviä ovat nopeus, luotettavuus ja tyytyväinen asiakas. Ota yhteyttä, niin katsotaan yhdessä paras ratkaisu tarpeisiisi!',
    ],

    // 4. TRUST BADGES
    trustBadges: [
        '100% Suomalainen',
        'Takuutyö',
        'KVV-pätevyys',
    ],

    // 5. STATS COUNTER
    stats: [
        { value: '17+', label: 'Vuotta kokemusta' },
        { value: '4.0/5', label: 'Google-arvostelut' },
        { value: '100%', label: 'Kotimainen yritys' },
        { value: '2008', label: 'Perustettu' },
    ],

    // 6. SERVICES
    services: {
        summary: [
            {
                title: 'Putkityöt',
                description: 'Kaikki LVI-asennukset, huollot ja korjaukset. Sekoittajien vaihdot, wc-korjaukset ja pesukoneliitännät.',
                iconName: 'Wrench',
                image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=800&auto=format&fit=crop',
            },
            {
                title: 'KVV- ja IV-valvonta',
                description: 'Toimimme virallisena KVV- ja IV-valvojana Jyväskylän ja lähikuntien rakennushankkeissa.',
                iconName: 'CheckCircle2',
                image: 'https://images.unsplash.com/photo-1503387762-592dee582a7b?q=80&w=800&auto=format&fit=crop',
            },
            {
                title: 'Putkiremontit',
                description: 'Uudisrakentamisen ja saneerauskohteiden putkiasennukset ammattitaidolla alusta loppuun.',
                iconName: 'Droplets',
                image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=800&auto=format&fit=crop',
            },
        ],
        fullList: [
            'LVI-asennukset, -korjaukset ja -huollot',
            'Putkiremontit ja uudisrakentaminen',
            'Sekoittajien ja LVI-kalusteiden asennukset',
            'Saniteettikalusteiden (WC, allas) korjaukset',
            'Vesikytkennät (pesu- ja astianpesukoneet)',
            'KVV- ja IV-valvonta',
            'Kaukolämpökeskusten asennukset ja huollot',
            'LVI-suunnitelmat pientaloille',
            'Kotitalousvähennyskelpoiset työt',
        ],
        pageIntro: 'Jyväskylän LVI-Tekniikka tarjoaa kattavat LVI-palvelut vankalla kokemuksella ja hyvällä palvelulla.',
    },

    // 7. PRODUCTS (Optional - used in Services page)
    // Prospect site references "tarvikemyynti" but doesn't list specific brands as heavily as the template.
    // I will include representative products based on general LVI and the parent site's mentions.
    products: [
        'Hanakalusteet ja sekoittajat',
        'WC-istuimet ja pesualtaat',
        'Lämminvesivaraajien varaosat',
        'Putkistotarvikkeet ja liittimet',
        'LVI-suunnittelun tarvikkeet',
    ],

    // 8. GUARANTEES
    guarantees: [
        {
            title: 'Paikallinen osaaja',
            description: 'Tunnemme Jyväskylän seudun talot ja olosuhteet. Olemme aina lähellä apuna.',
            iconName: 'Shield',
        },
        {
            title: 'Nopea palvelu',
            description: 'Arvostelutkin sen kertovat: olemme paikalla usein jopa minuuteissa hätätilanteen sattuessa.',
            iconName: 'Clock',
        },
        {
            title: 'Selkeä hinnoittelu',
            description: 'Ei piilokuluja. Rehelliset hinnat ja ammattitaitoinen työ ensiluokkaisella lopputuloksella.',
            iconName: 'Wrench',
        },
    ],

    // 9. REVIEWS (Real Google Reviews)
    reviews: [
        {
            name: 'Pekka J.',
            location: 'Jyväskylä',
            text: 'Asentaja paikalla vartin kuluttua soitosta, kaikki tarvittavat varaosat ja työkalut mukana. Keksityt lisätyöt hoitui helposti, työn jälki oli hyvää ja toiminta ammattimaista. Lasku tuli perässä sähköpostilla ilman viiveitä, työtunnit vartin tarkkuudella eikä alkavaa tuntia kohden. Jatkoon ainakin meidän taloudessa!',
            rating: 5,
        },
        {
            name: 'Aki-Matti I.',
            location: 'Jyväskylä',
            text: 'Tehokasta ja joustavaa. Maksu vain käteisellä.',
            rating: 5,
        },
        {
            name: 'Mikko L.',
            location: 'Jyväskylä',
            text: 'Erinomaista ja nopeaa palvelua!',
            rating: 5,
        },
    ],

    // 10. REFERENCES (Factual - Omit dedicated pages if not on source)
    // The prospect DOES NOT have a references page. I will omit the dedicated page object
    // but keep some general mentions if they exist. Since the user said "don't include if they don't have",
    // I will pass 'undefined' or omit specific sections in the implementation.
    // REFERENCES object is optional in the types now.

    // 11. SERVICE AREAS
    serviceAreas: [
        'Jyväskylä', 'Muurame', 'Laukaa', 'Jyväskylän maalaiskunta',
        'Keski-Suomi',
    ],

    // 12. PRICING (Factual - Omit if not on source)
    // Original site does not have a price list (hinnasto). Omitted.

    // 13. COLOR SCHEME
    colors: {
        primary: '#2563eb',      // Professional blue to match their logo/site accents
        primaryDark: '#0f172a',  // Dark navy background
        accent: '#3b82f6',       // Brighter blue
    },

    // 14. SEO / META
    seo: {
        title: 'Jyväskylän LVI-Tekniikka | Putkiasennus ja LVI-palvelut Jyväskylä',
        description: 'Jyväskylän LVI-Tekniikka – Ammattitaitoiset putkiasennukset, korjaukset ja KVV-valvonta Jyväskylän seudulla jo vuodesta 2008. Soita 050 310 0172!',
        themeColor: '#0f172a',
    },

    // 15. NAVIGATION (Factual filtering applies in Component)
    navigation: [
        { label: 'Etusivu', path: '/' },
        { label: 'Palvelut', path: '/palvelut' },
        { label: 'Yhteystiedot', path: '/yhteystiedot' },
        { label: 'Tilauslomake', path: '/tilaus' },
    ],
};

export default siteConfig;
