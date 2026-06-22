import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://umiyajigearchakkar.com';

const pages = {
  '/': {
    title: 'Umiyaji Gear Chakkar | Gearbox Service & Gear Manufacturer Rajkot',
    description: 'Umiyaji Gear Chakkar is a Rajkot gearbox service and industrial gear manufacturer for gearbox repairing, fitting, maintenance, worm gear, helical gear, pinion and gear shaft work.'
  },
  '/products': {
    title: 'Gearbox & Industrial Gear Products | Umiyaji Gear Chakkar Rajkot',
    description: 'Industrial gear products in Rajkot including worm gearbox, helical gearbox, NMRV worm gearbox, speed reducer gearbox, gear shaft, helical pinion and electric motor support.'
  },
  '/services': {
    title: 'Gearbox Repairing & Gearbox Service Rajkot | Umiyaji Gear Chakkar',
    description: 'Gearbox repairing, fitting, maintenance, alignment, gearbox service and emergency industrial gearbox support by Umiyaji Gear Chakkar in Rajkot, Gujarat.'
  },
  '/projects': {
    title: 'Industrial Gearbox Project Work | Umiyaji Gear Chakkar',
    description: 'Workshop project gallery for industrial gear manufacturing, gearbox repair, fitting, helical gearbox service, pinion work and custom machinery parts.'
  },
  '/contact': {
    title: 'Contact Umiyaji Gear Chakkar | Gearbox Service Rajkot',
    description: 'Contact Umiyaji Gear Chakkar in Rajkot for gearbox service, gearbox repairing, fitting, industrial gear manufacturing, gear shaft and custom gear work.'
  }
};

function setMeta(name, content, attr = 'name') {
  let element = document.head.querySelector(`meta[${attr}="${name}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, name);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = pages[pathname] || pages['/'];
    const canonical = `${SITE_URL}${pathname === '/' ? '/' : pathname}`;

    document.title = page.title;
    setMeta('description', page.description);
    setMeta('og:title', page.title, 'property');
    setMeta('og:description', page.description, 'property');
    setMeta('og:url', canonical, 'property');
    setMeta('twitter:title', page.title);
    setMeta('twitter:description', page.description);
    setCanonical(canonical);
  }, [pathname]);

  return null;
}
