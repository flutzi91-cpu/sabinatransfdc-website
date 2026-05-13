import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Bus,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Factory,
  FileText,
  Mail,
  MapPin,
  Menu,
  ShieldCheck,
  X,
} from 'lucide-react';
import './styles.css';
import {
  getAnalyticsConsentStatus,
  initAnalyticsConsent,
  setAnalyticsConsent,
  trackContactClick,
  trackContactFormSubmit,
  trackEmailClick,
  trackPageView,
  trackRequestQuoteClick,
  trackServicesTransportClick,
} from './analytics';

const imageAssets = {
  logo: '/images/logo-sabinatransfdc.png',
  hero: '/images/hero-sabinatransfdc-vans.jpg',
  fleetLineup: '/images/fleet-lineup-headquarters.jpg',
  blackVans: '/images/black-vans-headquarters.jpg',
  redSprinterNight: '/images/red-sprinter-night.jpg',
  busesHeadquarters: '/images/buses-headquarters.jpg',
  interior: '/images/interior-microbus.jpg',
};

const content = {
  ro: {
    metaTitle: 'SabinaTransFDC – Transport angajați pentru companii',
    nav: { services: 'Servicii', process: 'Proces', fleet: 'Flotă', quote: 'Ofertă', contact: 'Contact', cta: 'Cere ofertă' },
    hero: {
      badge: 'Transport B2B pentru companii, fabrici și parcuri industriale',
      title: 'Transport angajați organizat pentru companii.',
      text: 'SabinaTransFDC asigură transportul angajaților de la stații sau puncte stabilite către fabrică, depozit, sediu sau locul de muncă — cu trasee adaptate programului companiei. Activă din 2005, compania colaborează cu peste 50 de companii, inclusiv parteneri multinaționali.',
      primary: 'Solicită ofertă pe email',
      secondary: 'Vezi serviciile',
      stats: [
        ['Serviciu principal', 'Transport angajați'],
        ['Experiență', 'Din 2005'],
        ['Colaborări', '50+ companii'],
      ],
      imageTags: ['Rute corporate', 'Transport angajați', 'Curse speciale'],
    },
    fleetMotion: ['transport angajați', 'rute corporate', 'curse speciale'],
    servicesIntro: {
      label: 'Servicii',
      title: 'Soluții de mobilitate pentru companii care depind de punctualitatea echipelor.',
      text: 'Serviciile sunt gândite pentru administratori, manageri HR, logistică, operațiuni și fabrici care au nevoie de transport stabil pentru angajați.',
    },
    services: [
      ['factory', 'Transport angajați pentru companii', 'Preluăm angajații din stații, localități sau puncte agreate și îi transportăm către fabrică, depozit, sediu sau parc industrial.'],
      ['clock', 'Rute adaptate schimburilor', 'Organizăm curse în funcție de programul companiei: schimburi, retur, transport recurent și ajustări operaționale.'],
      ['bus', 'Curse ocazionale cu microbuz sau autobuz', 'Microbuze și autobuze pentru delegații, evenimente, vizite de lucru sau transport special de grup, în funcție de disponibilitate și necesar.'],
    ],
    importance: {
      label: 'De ce contează',
      title: 'Transportul angajaților este parte din funcționarea companiei.',
      text: 'Pentru o fabrică sau un parc industrial, întârzierile de transport pot afecta schimburile, producția și prezența la lucru. De aceea, traseul și programul trebuie gândite ca un serviciu operațional.',
      benefits: [
        'Soluții dedicate companiilor, fabricilor și parcurilor industriale',
        'Preluare din stații sau puncte stabilite împreună cu beneficiarul',
        'Programare în funcție de schimburi, flux operațional și necesar de personal',
        'Comunicare directă pentru modificări de traseu și curse suplimentare',
        'Transport zilnic, recurent sau ocazional, în funcție de contract',
        'Microbuze și autobuze potrivite pentru grupuri de angajați și deplasări corporate',
      ],
    },
    animatedFleet: {
      label: 'Flotă în mișcare',
      title: 'Vehicule reale, prezentate într-un mod premium.',
      text: 'Pozele flotei sunt integrate cu animații discrete: faruri, reflexii, mișcare, parallax și tranziții elegante.',
      cards: [
        [imageAssets.blackVans, 'Microbuze corporate', 'Ideal pentru rute zilnice și transport angajați'],
        [imageAssets.redSprinterNight, 'Curse speciale', 'Prezentare premium cu efect de lumină'],
        [imageAssets.fleetLineup, 'Flotă completă', 'Capacitate adaptată pentru companii și fabrici'],
        [imageAssets.interior, 'Interior confortabil', 'Spațiu curat, lumină ambientală și confort'],
      ],
    },
    processIntro: {
      label: 'Proces de lucru',
      title: 'De la necesar la traseu operațional.',
      text: 'Oferta se configurează în funcție de traseu, program, frecvență, vehicul și condițiile colaborării.',
    },
    process: [
      ['01', 'Analizăm necesarul', 'Stabilim locația companiei, localitățile angajaților, programul schimburilor și numărul estimat de pasageri.'],
      ['02', 'Configurăm traseul', 'Definim stațiile, orele de plecare, returul și traseul optim pentru punctualitate și eficiență.'],
      ['03', 'Trimitem oferta', 'Oferta este adaptată frecvenței, numărului de curse, distanței și vehiculului necesar.'],
      ['04', 'Executăm cursele', 'Transportul se realizează conform programului agreat, cu comunicare directă pentru ajustări.'],
    ],
    fleetIntro: {
      label: 'Flotă',
      title: 'Vehicule pentru rute corporate și curse speciale.',
      text: 'Pentru transport zilnic sau ocazional, companiile pot solicita microbuz sau autobuz cu șofer, în funcție de numărul de pasageri, traseu și program.',
    },
    fleet: [
      ['Microbuze Mercedes Sprinter', 'Transport angajați • curse corporate • deplasări speciale', 'Vehicule potrivite pentru rute regulate, curse ocazionale și transport de grup. Flota poate include modele din intervalul 2015–2026, în funcție de disponibilitate și tipul cursei.'],
      ['Mercedes Vito / vehicule pentru grupuri mici', 'Grupuri restrânse • transferuri • curse flexibile', 'Soluție practică pentru companii care au nevoie de transport eficient pentru echipe mai mici, transferuri punctuale sau deplasări corporate.'],
      ['Autobuze Mercedes și vehicule de capacitate mai mare', 'Fluxuri mari de angajați • rute regulate • transport corporate', 'Pentru companii cu necesar mai mare de transport, pot fi utilizate autobuze sau vehicule de capacitate ridicată, în funcție de traseu și program.'],
    ],
    offer: {
      label: 'Solicitare ofertă B2B',
      title: 'Ai nevoie de transport pentru angajații companiei?',
      text: 'Trimite datele principale despre traseu și program. Oferta se configurează în funcție de locații, număr de angajați, frecvență și tipul vehiculului necesar.',
      companies: 'Pentru companii',
      companiesText: 'Contracte, rute regulate, schimburi',
      special: 'Pentru curse speciale',
      specialText: 'Delegații, evenimente, deplasări',
    },
    form: {
      title: 'Formular ofertă transport', company: 'Nume companie', contactPerson: 'Persoană de contact', email: 'Email', phone: 'Telefon opțional', location: 'Locație fabrică / sediu', pickup: 'Stații / localități de preluare', schedule: 'Program schimburi', employees: 'Număr aproximativ angajați', tripType: 'Tip cursă', message: 'Detalii suplimentare', daily: 'Zilnică', recurring: 'Recurentă', occasional: 'Ocazională', submit: 'Trimite cererea de ofertă', success: 'Se va deschide clientul de email cu cererea completată.'
    },
    seo: {
      label: 'Transport corporate',
      title: 'Transport angajați pentru fabrici, depozite și companii.',
      text: 'SabinaTransFDC oferă soluții de transport pentru angajați, navetă corporate, curse programate pentru schimburi și închiriere microbuz sau autobuz cu șofer pentru curse ocazionale.',
      tags: ['Transport angajați', 'Transport fabrici', 'Transport corporate', 'Închiriere microbuz cu șofer', 'Curse pentru schimburi', 'Transport parcuri industriale'],
    },
    faq: [
      ['Pentru ce tip de companii este potrivit serviciul?', 'Serviciul este potrivit pentru fabrici, depozite, parcuri industriale, companii cu personal în schimburi și angajatori care au nevoie de transport organizat pentru echipe.'],
      ['Cum se stabilește traseul pentru angajați?', 'Traseul se stabilește împreună cu beneficiarul, în funcție de localitățile angajaților, stațiile de preluare, programul schimburilor și locația fabricii sau sediului.'],
      ['Se pot face curse zilnice?', 'Da. Transportul poate fi organizat ca serviciu recurent, zilnic sau pe schimburi, în funcție de programul companiei și de numărul de angajați transportați.'],
      ['Se pot închiria vehicule pentru curse ocazionale?', 'Da. Pentru delegații, evenimente, vizite de lucru sau deplasări speciale, se pot solicita microbuze sau autobuze cu șofer, în funcție de disponibilitate.'],
    ],
    contact: {
      label: 'Contact', title: 'Discută o ofertă pentru compania ta.', text: 'Pentru o ofertă exactă, transmite locația, traseele, schimburile și numărul de angajați. Revenim cu o soluție adaptată nevoii operaționale.', email: 'Email', office: 'Sediu', companyData: 'Date firmă', address: 'Calea Aurel Vlaicu nr. 270, Arad', details: 'CUI 17488080 • J02/740/2005',
    },
    legal: {
      privacy: 'Politică de confidențialitate', cookies: 'Politică cookies', terms: 'Termeni și condiții', back: 'Înapoi la site', note: 'Informații actualizate pentru utilizarea website-ului SabinaTransFDC.',
      privacyBody: ['SabinaTransFDC Company SRL prelucrează datele transmise prin formularul de contact sau prin email exclusiv pentru a răspunde solicitărilor de ofertă și pentru comunicare comercială B2B.', 'Datele pot include nume, companie, email, telefon, locații de preluare, program de transport și alte informații furnizate voluntar.', 'Website-ul folosește Google Analytics 4, cu Measurement ID G-WEE7MHETH1, pentru statistici agregate despre vizite, afișări de pagină și interacțiuni precum click pe ofertă, contact, servicii, email și trimiterea formularului.', 'Google Analytics este activat doar după acordul pentru cookie-uri de analiză. Datele pot fi procesate de Google Ireland Limited și, după caz, de Google LLC, conform politicilor Google aplicabile.', 'Datele nu sunt vândute către terți. Ele pot fi păstrate cât este necesar pentru comunicarea comercială, ofertare, contractare și obligații legale aplicabile.', 'Pentru solicitări privind datele personale, contactul principal este contact@sabinafdc.com.'],
      cookiesBody: ['Website-ul folosește cookie-uri tehnice necesare funcționării și stocare locală pentru reținerea opțiunii de consimțământ.', 'După acceptare, Google Analytics 4 poate seta cookie-uri de analiză, precum _ga și _ga_<container>, pentru măsurarea traficului și a evenimentelor de interacțiune pe sabinafdc.com.', 'Evenimentele urmărite includ page_view, click contact, click cerere ofertă, submit formular contact, click servicii transport și click email.', 'Utilizatorii pot accepta sau respinge cookie-urile de analiză din bannerul de consimțământ și pot controla cookie-urile și din setările browserului.'],
      termsBody: ['Informațiile de pe website sunt prezentate în scop informativ și comercial B2B.', 'Ofertele de transport se stabilesc individual, în funcție de traseu, frecvență, număr de pasageri, program și disponibilitatea vehiculelor.', 'Trimiterea formularului nu reprezintă contract ferm. Colaborarea se confirmă prin ofertă, acord scris sau contract între părți.', 'SabinaTransFDC Company SRL își rezervă dreptul de a actualiza informațiile de pe website.'],
    },
    footer: 'Toate drepturile rezervate.',
    mailSubject: 'Solicitare ofertă transport angajați',
    mailBody: 'Bună ziua,%0D%0A%0D%0AVă rog să îmi trimiteți o ofertă pentru transport angajați.%0D%0A%0D%0ACompanie:%0D%0ALocație fabrică / sediu:%0D%0AStații sau puncte de preluare:%0D%0AProgram schimburi:%0D%0ANumăr aproximativ angajați:%0D%0AFrecvență curse:%0D%0A%0D%0AMulțumesc.',
  },
  en: {
    metaTitle: 'SabinaTransFDC – Employee transport for companies',
    nav: { services: 'Services', process: 'Process', fleet: 'Fleet', quote: 'Quote', contact: 'Contact', cta: 'Request quote' },
    hero: {
      badge: 'B2B transport for companies, factories and industrial parks',
      title: 'Organized employee transport for companies.',
      text: 'SabinaTransFDC provides employee transport from agreed stations or pickup points to factories, warehouses, offices or workplaces — with routes adapted to each company’s schedule. Active since 2005, the company works with over 50 companies, including multinational partners.',
      primary: 'Request quote by email', secondary: 'View services',
      stats: [['Core service', 'Employee transport'], ['Experience', 'Since 2005'], ['Collaborations', '50+ companies']],
      imageTags: ['Corporate routes', 'Employee transport', 'Special trips'],
    },
    fleetMotion: ['employee transport', 'corporate routes', 'special trips'],
    servicesIntro: { label: 'Services', title: 'Mobility solutions for companies that depend on workforce punctuality.', text: 'Our services are designed for administrators, HR managers, logistics teams, operations managers and factories that need stable employee transport.' },
    services: [
      ['factory', 'Employee transport for companies', 'We pick up employees from agreed stations, towns or collection points and transport them to factories, warehouses, offices or industrial parks.'],
      ['clock', 'Routes adapted to shifts', 'We organize trips around the company schedule: shifts, return routes, recurring transport and operational adjustments.'],
      ['bus', 'Occasional minibus and bus trips', 'Minibuses and buses for delegations, events, working visits or special group transport, depending on availability and requirements.'],
    ],
    importance: { label: 'Why it matters', title: 'Employee transport is part of company operations.', text: 'For a factory or industrial park, transport delays can affect shifts, production and attendance. That is why routes and schedules must be managed as an operational service.', benefits: ['Dedicated solutions for companies, factories and industrial parks', 'Pickup from stations or agreed points arranged with the client', 'Scheduling based on shifts, operational flow and staffing needs', 'Direct communication for route changes and extra trips', 'Daily, recurring or occasional transport, depending on the contract', 'Minibuses and buses suitable for employee groups and corporate travel'] },
    animatedFleet: { label: 'Fleet in motion', title: 'Real vehicles, presented with a premium visual system.', text: 'Fleet photos are integrated with subtle animations: headlights, reflections, motion, parallax and smooth transitions.', cards: [[imageAssets.blackVans, 'Corporate minibuses', 'Ideal for daily routes and employee transport'], [imageAssets.redSprinterNight, 'Special trips', 'Premium presentation with light effects'], [imageAssets.fleetLineup, 'Complete fleet', 'Capacity adapted for companies and factories'], [imageAssets.interior, 'Comfortable interior', 'Clean space, ambient light and comfort']] },
    processIntro: { label: 'Work process', title: 'From transport need to operational route.', text: 'Each quote is configured based on route, schedule, frequency, vehicle type and collaboration conditions.' },
    process: [['01', 'We assess the need', 'We define the company location, employee pickup areas, shift schedule and estimated number of passengers.'], ['02', 'We configure the route', 'We define pickup points, departure times, return routes and the optimal route for punctuality and efficiency.'], ['03', 'We send the quote', 'The quote is adapted to frequency, number of trips, distance and required vehicle type.'], ['04', 'We operate the trips', 'Transport is provided according to the agreed schedule, with direct communication for adjustments.']],
    fleetIntro: { label: 'Fleet', title: 'Vehicles for corporate routes and special trips.', text: 'For daily or occasional transport, companies can request a minibus or bus with driver, depending on passenger numbers, route and schedule.' },
    fleet: [['Mercedes Sprinter minibuses', 'Employee transport • corporate trips • special travel', 'Vehicles suitable for regular routes, occasional trips and group transport. The fleet may include models from 2015–2026, depending on availability and trip type.'], ['Mercedes Vito / vehicles for smaller groups', 'Smaller groups • transfers • flexible trips', 'A practical solution for companies that need efficient transport for smaller teams, point-to-point transfers or corporate travel.'], ['Mercedes buses and higher-capacity vehicles', 'Larger employee flows • regular routes • corporate transport', 'For companies with higher transport needs, buses or larger-capacity vehicles can be used depending on route and schedule.']],
    offer: { label: 'B2B quote request', title: 'Do you need transport for your company’s employees?', text: 'Send the main route and schedule details. The quote is configured based on locations, number of employees, frequency and required vehicle type.', companies: 'For companies', companiesText: 'Contracts, regular routes, shifts', special: 'For special trips', specialText: 'Delegations, events, business travel' },
    form: { title: 'Transport quote form', company: 'Company name', contactPerson: 'Contact person', email: 'Email', phone: 'Optional phone', location: 'Factory / office location', pickup: 'Pickup stations / towns', schedule: 'Shift schedule', employees: 'Approximate number of employees', tripType: 'Trip type', message: 'Additional details', daily: 'Daily', recurring: 'Recurring', occasional: 'Occasional', submit: 'Send quote request', success: 'Your email client will open with the completed request.' },
    seo: { label: 'Corporate transport', title: 'Employee transport for factories, warehouses and companies.', text: 'SabinaTransFDC provides employee transport solutions, corporate shuttle services, scheduled shift transport and minibus or bus hire with driver for occasional trips.', tags: ['Employee transport', 'Factory transport', 'Corporate transport', 'Minibus hire with driver', 'Shift transport', 'Industrial park transport'] },
    faq: [['What type of companies is this service suitable for?', 'The service is suitable for factories, warehouses, industrial parks, companies with shift-based staff and employers that need organized transport for teams.'], ['How is the employee route established?', 'The route is defined together with the client, based on employee locations, pickup stations, shift schedule and the factory or office location.'], ['Can daily routes be arranged?', 'Yes. Transport can be organized as a recurring, daily or shift-based service depending on the company schedule and number of employees transported.'], ['Can vehicles be hired for occasional trips?', 'Yes. For delegations, events, working visits or special trips, minibuses or buses with driver can be requested depending on availability.']],
    contact: { label: 'Contact', title: 'Discuss a quote for your company.', text: 'For an accurate quote, send the location, routes, shifts and number of employees. We will return with a solution adapted to your operational needs.', email: 'Email', office: 'Office', companyData: 'Company details', address: 'Calea Aurel Vlaicu no. 270, Arad, Romania', details: 'Tax ID 17488080 • J02/740/2005' },
    legal: { privacy: 'Privacy Policy', cookies: 'Cookie Policy', terms: 'Terms and Conditions', back: 'Back to website', note: 'Information updated for use of the SabinaTransFDC website.', privacyBody: ['SabinaTransFDC Company SRL processes data submitted through the contact form or by email only to respond to quote requests and B2B commercial communication.', 'Data may include name, company, email, phone, pickup locations, transport schedule and other information voluntarily provided.', 'The website uses Google Analytics 4, with Measurement ID G-WEE7MHETH1, for aggregated statistics about visits, page views and interactions such as quote clicks, contact clicks, services clicks, email clicks and form submissions.', 'Google Analytics is enabled only after consent for analytics cookies. Data may be processed by Google Ireland Limited and, where applicable, Google LLC, under Google policies.', 'Data is not sold to third parties. It may be retained as necessary for business communication, quoting, contracting and applicable legal obligations.', 'For personal data requests, please contact contact@sabinafdc.com.'], cookiesBody: ['The website uses technical cookies required for operation and local storage to remember the consent choice.', 'After acceptance, Google Analytics 4 may set analytics cookies, such as _ga and _ga_<container>, to measure traffic and interaction events on sabinafdc.com.', 'Tracked events include page_view, contact click, quote request click, contact form submit, transport services click and email click.', 'Users can accept or reject analytics cookies from the consent banner and can also control cookies in browser settings.'], termsBody: ['The information on this website is provided for informational and B2B commercial purposes.', 'Transport offers are established individually based on route, frequency, passenger number, schedule and vehicle availability.', 'Submitting the form does not constitute a binding contract. Collaboration is confirmed through an offer, written agreement or contract between the parties.', 'SabinaTransFDC Company SRL reserves the right to update the website information.'] },
    footer: 'All rights reserved.',
    mailSubject: 'Employee transport quote request',
    mailBody: 'Hello,%0D%0A%0D%0APlease send me a quote for employee transport.%0D%0A%0D%0ACompany:%0D%0AFactory / office location:%0D%0APickup stations or points:%0D%0AShift schedule:%0D%0AApproximate number of employees:%0D%0ATrip frequency:%0D%0A%0D%0AThank you.',
  },
};

const fadeUp = { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };

function Button({ children, variant = 'primary', className = '', ...props }) {
  return <button className={`btn btn-${variant} ${className}`} {...props}>{children}</button>;
}

function BrandLogo() {
  return (
    <a href="/" className="brand" onClick={(e) => { e.preventDefault(); history.pushState(null, '', '/'); window.dispatchEvent(new Event('popstate')); }}>
      <div className="brand-word"><span>SabinaTrans</span><span>FDC</span></div>
      <div className="brand-lines"><i /><b /></div>
      <div className="brand-sub">Corporate Employee Transport</div>
    </a>
  );
}

function ServiceIcon({ name }) {
  if (name === 'factory') return <Factory />;
  if (name === 'clock') return <Clock />;
  return <Bus />;
}

function Header({ lang, setLang, t }) {
  const [open, setOpen] = useState(false);
  const navItems = [['#servicii', t.nav.services], ['#proces', t.nav.process], ['#flota', t.nav.fleet], ['#oferta', t.nav.quote], ['#contact', t.nav.contact]];
  const handleNavClick = (href, source) => {
    if (href === '#contact') trackContactClick(source);
    if (href === '#servicii') trackServicesTransportClick(source);
    if (href === '#oferta') trackRequestQuoteClick(source);
  };
  return (
    <header className="site-header">
      <div className="header-inner">
        <BrandLogo />
        <nav className="desktop-nav">{navItems.map(([href, label]) => <a key={href} href={href} onClick={() => handleNavClick(href, 'desktop_nav')}>{label}</a>)}</nav>
        <div className="header-actions">
          <div className="lang-toggle"><button className={lang === 'ro' ? 'active' : ''} onClick={() => setLang('ro')}>RO</button><button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button></div>
          <a href={`mailto:contact@sabinafdc.com?subject=${encodeURIComponent(t.mailSubject)}&body=${t.mailBody}`} className="desktop-cta" onClick={() => trackRequestQuoteClick('header_cta')}><Button variant="light"><Mail size={18} />{t.nav.cta}</Button></a>
          <button className="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <div className="mobile-nav">{navItems.map(([href, label]) => <a key={href} href={href} onClick={() => { handleNavClick(href, 'mobile_nav'); setOpen(false); }}>{label}</a>)}</div>}
    </header>
  );
}

function HeroFleetPanel({ lang, t }) {
  return (
    <motion.div animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.75, delay: 0.12 }} className="hero-panel">
      <img src={imageAssets.hero} alt="SabinaTransFDC fleet" />
      <div className="image-shade" />
      <div className="headlight one" /><div className="headlight two" />
      <motion.div className="light-sweep" animate={{ x: ['-130%', '520%'], opacity: [0, 0.9, 0] }} transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }} />
      <div className="hero-tags">{t.hero.imageTags.map((tag) => <span key={tag}>{tag}</span>)}</div>
    </motion.div>
  );
}

function MovingFleetAnimation({ t }) {
  const colors = ['dark', 'light', 'red'];
  return (
    <div className="moving-road-wrap">
      <div className="moving-road">
        <div className="road-line" />
        <div className="lane-dashes">{Array.from({ length: 18 }).map((_, i) => <span key={i} />)}</div>
        {t.fleetMotion.map((label, i) => (
          <motion.div key={label} className={`mini-bus mini-${colors[i]}`} animate={{ x: ['-45%', '118%'] }} transition={{ duration: [13, 17, 15][i], repeat: Infinity, ease: 'linear', delay: [0, 3.5, 7][i] }}>
            <Bus /><strong>{label}</strong>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function HomePage({ lang, t }) {
  const mailto = `mailto:contact@sabinafdc.com?subject=${encodeURIComponent(t.mailSubject)}&body=${t.mailBody}`;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t.contact.address)}`;
  const handleQuoteSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const get = (name) => String(formData.get(name) || '').trim();
    trackContactFormSubmit({ language: lang, trip_type: get('tripType') });
    const subject = lang === 'ro' ? 'Solicitare ofertă transport angajați' : 'Employee transport quote request';
    const body = lang === 'ro'
      ? `Bună ziua,\n\nVă rog să îmi trimiteți o ofertă pentru transport angajați.\n\nCompanie: ${get('company')}\nPersoană de contact: ${get('contactPerson')}\nEmail: ${get('email')}\nTelefon: ${get('phone')}\nLocație fabrică / sediu: ${get('location')}\nStații / localități de preluare: ${get('pickup')}\nProgram schimburi: ${get('schedule')}\nNumăr aproximativ angajați: ${get('employees')}\nTip cursă: ${get('tripType')}\n\nDetalii suplimentare:\n${get('message')}\n\nMulțumesc.`
      : `Hello,\n\nPlease send me a quote for employee transport.\n\nCompany: ${get('company')}\nContact person: ${get('contactPerson')}\nEmail: ${get('email')}\nPhone: ${get('phone')}\nFactory / office location: ${get('location')}\nPickup stations / towns: ${get('pickup')}\nShift schedule: ${get('schedule')}\nApproximate number of employees: ${get('employees')}\nTrip type: ${get('tripType')}\n\nAdditional details:\n${get('message')}\n\nThank you.`;
    window.location.href = `mailto:contact@sabinafdc.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main>
      <section id="acasa" className="hero-section">
        <div className="orb orb-blue" /><div className="orb orb-red" />
        <div className="container hero-grid">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="hero-copy">
            <motion.div variants={fadeUp} className="badge"><ShieldCheck size={17} /><span>{t.hero.badge}</span></motion.div>
            <motion.h1 variants={fadeUp}>{t.hero.title}</motion.h1>
            <motion.p variants={fadeUp}>{t.hero.text}</motion.p>
            <motion.div variants={fadeUp} className="hero-buttons"><a href={mailto} onClick={() => trackRequestQuoteClick('hero_email_cta')}><Button><Mail size={20} />{t.hero.primary}</Button></a><a href="#servicii" onClick={() => trackServicesTransportClick('hero_services_cta')}><Button variant="outline">{t.hero.secondary}<ArrowRight size={20} /></Button></a></motion.div>
            <motion.div variants={fadeUp} className="stats-grid">{t.hero.stats.map(([label, value]) => <div key={label}><small>{label}</small><strong>{value}</strong></div>)}</motion.div>
          </motion.div>
          <HeroFleetPanel lang={lang} t={t} />
        </div>
        <MovingFleetAnimation t={t} />
      </section>

      <section className="cinematic-fleet" id="flota-animata">
        <div className="scan-line" />
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp} className="section-head narrow">
            <span>{t.animatedFleet.label}</span><h2>{t.animatedFleet.title}</h2><p>{t.animatedFleet.text}</p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="photo-grid">
            {t.animatedFleet.cards.map(([src, title, note], index) => <motion.div key={title} variants={fadeUp} whileHover={{ y: -8, scale: 1.015 }} className="photo-card"><div className="photo"><img src={src} alt={title} /><div className="image-shade" /><motion.div className="light-sweep" animate={{ x: ['-120%', '360%'], opacity: [0, 0.8, 0] }} transition={{ duration: 3.8, repeat: Infinity, delay: index * 0.8, ease: 'easeInOut' }} /><div className="headlight small" /></div><div className="photo-text"><h3>{title}</h3><p>{note}</p></div></motion.div>)}
          </motion.div>
        </div>
      </section>

      <section id="servicii" className="section dark"><div className="container"><div className="intro-grid"><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="section-head"><span>{t.servicesIntro.label}</span><h2>{t.servicesIntro.title}</h2></motion.div><p>{t.servicesIntro.text}</p></div><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="cards three">{t.services.map(([icon, title, text]) => <motion.div variants={fadeUp} key={title} className="service-card"><div className="icon"><ServiceIcon name={icon} /></div><h3>{title}</h3><p>{text}</p></motion.div>)}</motion.div></div></section>

      <section className="section light"><div className="container importance-grid"><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="section-head"><span>{t.importance.label}</span><h2>{t.importance.title}</h2><p>{t.importance.text}</p></motion.div><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="benefits-grid">{t.importance.benefits.map((item) => <motion.div variants={fadeUp} key={item} className="benefit"><CheckCircle2 />{item}</motion.div>)}</motion.div></div></section>

      <section id="proces" className="section dark"><div className="container"><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="section-head narrow"><span>{t.processIntro.label}</span><h2>{t.processIntro.title}</h2><p>{t.processIntro.text}</p></motion.div><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="cards four">{t.process.map(([step, title, text]) => <motion.div variants={fadeUp} key={step} className="process-card"><strong>{step}</strong><h3>{title}</h3><p>{text}</p></motion.div>)}</motion.div></div></section>

      <section id="flota" className="section muted"><div className="container fleet-grid"><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="section-head"><span>{t.fleetIntro.label}</span><h2>{t.fleetIntro.title}</h2><p>{t.fleetIntro.text}</p></motion.div><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="cards three">{t.fleet.map(([name, use, description]) => <motion.div variants={fadeUp} key={name} className="fleet-card"><div className="fleet-image"><Bus /></div><h3>{name}</h3><b>{use}</b><p>{description}</p></motion.div>)}</motion.div></div></section>

      <section id="oferta" className="section dark"><div className="container"><motion.div initial={{ opacity: 1, scale: 1 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="offer-box"><div><span className="pill">{t.offer.label}</span><h2>{t.offer.title}</h2><p>{t.offer.text}</p><div className="offer-mini"><div><Building2 /><b>{t.offer.companies}</b><small>{t.offer.companiesText}</small></div><div><CalendarCheck /><b>{t.offer.special}</b><small>{t.offer.specialText}</small></div></div></div><form onSubmit={handleQuoteSubmit} action="mailto:contact@sabinafdc.com" method="post" encType="text/plain" className="quote-form"><h3>{t.form.title}</h3><div className="form-grid"><input required name="company" placeholder={t.form.company} /><input required name="contactPerson" placeholder={t.form.contactPerson} /><input required type="email" name="email" placeholder={t.form.email} /><input name="phone" placeholder={t.form.phone} /></div><input required name="location" placeholder={t.form.location} /><input required name="pickup" placeholder={t.form.pickup} /><div className="form-grid"><input name="schedule" placeholder={t.form.schedule} /><input name="employees" placeholder={t.form.employees} /></div><select name="tripType"><option>{t.form.daily}</option><option>{t.form.recurring}</option><option>{t.form.occasional}</option></select><textarea name="message" rows="4" placeholder={t.form.message} /><Button type="submit" variant="dark">{t.form.submit}<ArrowRight size={20} /></Button><small>{t.form.success}</small></form></motion.div></div></section>

      <section id="seo" className="section dark seo"><div className="container seo-grid"><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="section-head"><span>{t.seo.label}</span><h2>{t.seo.title}</h2><p>{t.seo.text}</p><div className="tag-cloud">{t.seo.tags.map((tag) => <i key={tag}>{tag}</i>)}</div></motion.div><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="faq-list">{t.faq.map(([q, a]) => <motion.div variants={fadeUp} key={q} className="faq"><h3>{q}</h3><p>{a}</p></motion.div>)}</motion.div></div></section>

      <section id="contact" className="section light"><div className="container contact-grid"><div className="section-head"><span>{t.contact.label}</span><h2>{t.contact.title}</h2><p>{t.contact.text}</p></div><div className="contact-cards"><div><Mail /><h3>{t.contact.email}</h3><p><a href={mailto} onClick={() => trackEmailClick('contact_section')}>contact@sabinafdc.com</a></p></div><div><MapPin /><h3>{t.contact.office}</h3><p><a href={mapUrl} target="_blank" rel="noreferrer" onClick={() => trackContactClick('address_google_maps')}>{t.contact.address}</a></p></div><div><FileText /><h3>{t.contact.companyData}</h3><p>{t.contact.details}</p></div></div></div></section>
    </main>
  );
}

function LegalPage({ lang, t, type }) {
  const title = t.legal[type];
  const body = t.legal[`${type}Body`];
  const mailto = `mailto:contact@sabinafdc.com?subject=${encodeURIComponent(t.mailSubject)}&body=${t.mailBody}`;
  const goHome = () => { history.pushState(null, '', '/'); window.dispatchEvent(new Event('popstate')); };
  return <main className="legal-page"><div className="container legal-card"><BrandLogo /><button className="back-link" onClick={goHome}>{t.legal.back}</button><h1>{title}</h1><p className="legal-note">{t.legal.note}</p>{body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<p><strong>Email:</strong> <a href={mailto} onClick={() => trackEmailClick('legal_page')}>contact@sabinafdc.com</a></p></div></main>;
}

function Footer({ t }) {
  const nav = (path) => (e) => { e.preventDefault(); history.pushState(null, '', path); window.dispatchEvent(new Event('popstate')); window.scrollTo(0,0); };
  return <footer><div className="container footer-inner"><p>© {new Date().getFullYear()} SabinaTransFDC Company SRL. {t.footer} • sabinafdc.com</p><nav><a href="/privacy" onClick={nav('/privacy')}>{t.legal.privacy}</a><a href="/cookies" onClick={nav('/cookies')}>{t.legal.cookies}</a><a href="/terms" onClick={nav('/terms')}>{t.legal.terms}</a></nav></div></footer>;
}

function CookieConsentBanner({ lang }) {
  const [status, setStatus] = useState(() => getAnalyticsConsentStatus());

  if (status === 'granted' || status === 'denied') return null;

  const text = lang === 'ro'
    ? {
        title: 'Cookie-uri de analiză',
        body: 'Folosim Google Analytics 4 pentru statistici agregate despre vizite și interacțiuni. Analytics pornește doar dacă accepți.',
        reject: 'Respinge',
        accept: 'Acceptă',
      }
    : {
        title: 'Analytics cookies',
        body: 'We use Google Analytics 4 for aggregated visit and interaction statistics. Analytics starts only if you accept.',
        reject: 'Reject',
        accept: 'Accept',
      };

  const chooseConsent = (granted) => {
    setAnalyticsConsent(granted, { trackCurrentPage: granted });
    setStatus(granted ? 'granted' : 'denied');
  };

  return (
    <div className="cookie-consent" role="dialog" aria-live="polite" aria-label={text.title}>
      <div>
        <strong>{text.title}</strong>
        <p>{text.body}</p>
      </div>
      <div className="cookie-actions">
        <button type="button" className="cookie-btn secondary" onClick={() => chooseConsent(false)}>{text.reject}</button>
        <button type="button" className="cookie-btn primary" onClick={() => chooseConsent(true)}>{text.accept}</button>
      </div>
    </div>
  );
}

function App() {
  const [lang, setLang] = useState('ro');
  const [path, setPath] = useState(window.location.pathname);
  const t = content[lang];

  useEffect(() => {
    initAnalyticsConsent();
  }, []);

  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.metaTitle;
  }, [lang, t.metaTitle]);

  useEffect(() => {
    trackPageView();
  }, [path, lang]);

  const legalType = useMemo(() => {
    if (path === '/privacy') return 'privacy';
    if (path === '/cookies') return 'cookies';
    if (path === '/terms') return 'terms';
    return null;
  }, [path]);

  return <><Header lang={lang} setLang={setLang} t={t} />{legalType ? <LegalPage lang={lang} t={t} type={legalType} /> : <HomePage lang={lang} t={t} />}<Footer t={t} /><CookieConsentBanner lang={lang} /></>;
}

createRoot(document.getElementById('root')).render(<App />);
