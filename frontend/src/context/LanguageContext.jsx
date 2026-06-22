import { createContext, useContext, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BadgeCheck,
  Cog,
  Factory,
  Gauge,
  Hammer,
  Layers3,
  PackageCheck,
  Settings,
  ShieldCheck,
  Timer,
  Truck,
  Users,
  Wrench
} from 'lucide-react';

const icons = { AlertTriangle, BadgeCheck, Cog, Factory, Gauge, Hammer, Layers3, PackageCheck, Settings, ShieldCheck, Timer, Truck, Users, Wrench };

const productImages = [
  '/images/gearbox/worm-gear-set.webp',
  '/images/gearbox/extruder-helical-gearbox.webp',
  '/images/gearbox/machined-spur-gear.webp',
  '/images/gearbox/spiral-bevel-gears.webp',
  '/images/gearbox/industrial-blue-gearbox.webp',
  '/images/gearbox/precision-gear-shaft.webp',
  '/images/gearbox/motor-mounted-gearbox.webp',
  '/images/gearbox/custom-industrial-gear.webp',
  '/images/gearbox/nmrv-worm-gearbox.jpeg',
  '/images/gearbox/shaft-mounted-speed-reducer.jpg',
  '/images/gearbox/inline-helical-gearbox.png',
  '/images/gearbox/flange-mounted-electric-motor.jpeg'
];

const projectImages = [
  '/images/projects/helical-gear-box-project.webp',
  '/images/projects/pinion-project.webp',
  '/images/gearbox/machined-spur-gear.webp',
  '/images/gearbox/worm-gear-set.webp',
  '/images/projects/fabrication-work-project.webp',
  '/images/projects/special-part-developing-project.webp'
];

const rawContent = {
  nav: ['Home', 'Products', 'Services', 'Projects', 'Contact'],
  filters: ['All', 'Gear', 'Gearbox', 'Shafts', 'Motors'],
  productsHeading: 'Products',
  mapEyebrow: 'Google Map',
  company: {
    name: 'UMIYAJI GEAR CHAKKAR',
    tagline: 'Precision in Every Gear',
    heroLine: 'Manufacturers of Industrial Gears & Gearbox Repairing Services.',
    description: 'Umiyaji Gear Chakkar is a Rajkot industrial gear manufacturer and gearbox service workshop for worm gears, helical gears, pinions, gear shafts, gearbox repairing, fitting, maintenance and custom gear work.'
  },
  common: {
    getQuote: 'Download Brochure',
    bookService: 'Book Service',
    sendGearPhoto: 'Send Gear Photo',
    callNow: 'Call Now',
    whatsappInquiry: 'WhatsApp Inquiry',
    inquireNow: 'Inquire Now',
    material: 'Material',
    application: 'Application',
    submitInquiry: 'Submit Inquiry',
    serviceInspection: 'Book Service Inspection',
    responseNote: 'Share a photo or machine detail for faster guidance.'
  },
  home: {
    stats: ['Custom gear manufacturing', 'Repair and fitting support', 'Rajkot industrial workshop'],
    excellenceEyebrow: 'Industrial Excellence',
    excellenceTitle: 'A precision-first manufacturing partner for factories.',
    excellenceText: 'Industrial engineering support for gear manufacturing, gearbox service and gearbox repairing in Rajkot.',
    excellencePara: 'UMIYAJI GEAR CHAKKAR supports factories with gear manufacturing, gearbox service, gearbox repairing, fitting, alignment, maintenance, and urgent breakdown support. The work is focused on practical workshop execution, suitable materials, and dependable service.',
    excellenceBlocks: ['Gear Manufacturing', 'Gearbox Repairing', 'Engineering Services'],
    productEyebrow: 'Product Showcase',
    productTitle: 'Industrial gears and transmission parts made for factory use.',
    serviceEyebrow: 'Gearbox Services',
    serviceTitle: 'Repair, fitting and maintenance support for critical equipment.',
    whyEyebrow: 'Why Choose Us',
    whyTitle: 'Factory-grade trust and execution.',
    industryEyebrow: 'Industries Served',
    industryTitle: 'Supporting gearbox-driven production teams across key sectors.',
    projectEyebrow: 'Project Gallery',
    projectTitle: 'Recent manufacturing, repair and fitting work.',
    ctaEyebrow: 'Quick Inquiry',
    ctaTitle: 'Need gearbox support?',
    ctaText: 'Send a photo, describe your issue, or request a quote for custom gear manufacturing.'
  },
  pages: {
    products: ['Products', 'Industrial gear catalog', 'Precision gear products for manufacturing, repair replacement, gearbox work, and custom machinery applications.', 'Gear and transmission parts for demanding factory machines.'],
    services: ['Services', 'Gearbox repair and industrial services', 'Premium service support for gearbox repair, fitting, maintenance, alignment, gearbox service and smooth drive performance.', 'Service support for production continuity.'],
    projects: ['Projects', 'Industrial project showcase', 'Manufacturing, repair, installation, before/after work and workshop process photos for a practical factory portfolio.', 'Industrial work and workshop capability.'],
    contact: ['Contact', 'Contact Umiyaji Gear Chakkar', 'Send gear manufacturing, gearbox repairing, fitting, maintenance and industrial engineering requirements.', 'Company Details']
  },
  form: {
    name: 'Name',
    customerName: 'Customer Name',
    companyName: 'Company Name',
    phone: 'Phone',
    phoneNumber: 'Phone Number',
    email: 'Email',
    location: 'Location',
    gearboxType: 'Gearbox Type',
    requirement: 'Requirement',
    message: 'Message',
    problemDescription: 'Problem Description',
    urgency: 'Urgency',
    normal: 'Normal',
    urgent: 'Urgent',
    emergency: 'Emergency',
    sending: 'Sending inquiry...',
    sent: 'Inquiry submitted successfully.',
    serviceSending: 'Submitting service inspection...',
    serviceSent: 'Service inspection request submitted successfully.',
    error: 'Unable to submit right now. Please call or WhatsApp us.'
  },
  products: [
    ['Worm Gear Set', 'Gear', 'Brass', 'Gearboxes, conveyors, lifting systems.', 'Precision worm gear set for compact power transmission and smooth speed reduction.'],
    ['Extruder Helical Gearbox', 'Gearbox', 'Alloy Steel', 'Plastic extrusion, process machinery, heavy-duty drives.', 'Heavy-duty helical gearbox built for stable torque transfer and continuous industrial running.'],
    ['Helical Pinion', 'Gear', 'Alloy Steel', 'Machine tools, rollers, pumps.', 'Helical pinion manufactured from alloy steel for smooth tooth contact, low-noise running, strong torque transfer, and dependable replacement work in industrial gearbox applications.'],
    ['Spiral Bevel Gear Set', 'Gear', 'Alloy Steel', 'Right-angle drives, plant machinery.', 'Quality spiral bevel gear set for angular transmission with smooth tooth contact.'],
    ['Heavy Duty Gearbox Service', 'Gearbox', 'Alloy Steel', 'Large gearbox repair, fitting, inspection and maintenance.', 'Heavy-duty gearbox service for large industrial drives, load-bearing machines, and production equipment.'],
    ['Precision Spur Gear Shaft', 'Shafts', 'Alloy Steel', 'Gearbox assemblies and couplings.', 'Precision machined spur gear shaft made to drawing, sample, or machine requirement.'],
    ['Industrial Helical Gearbox', 'Gearbox', 'Alloy Steel', 'Manufacturing lines and heavy drives.', 'Quality industrial gearbox for reliable power transfer in production environments.'],
    ['Custom Industrial Gear', 'Gear', 'Alloy Steel', 'Breakdown, replacement, custom builds.', 'Special-purpose industrial gear developed from sample, drawing, and exact dimensions.'],
    ['NMRV Worm Gearbox', 'Gearbox', 'Alloy Steel', 'Conveyors, packaging machines, food processing equipment, textile machines, and compact automation drives.', 'Compact right-angle worm gearbox designed for smooth speed reduction, high torque output, quiet running, and easy mounting where space is limited. Suitable for light to medium industrial machinery and motor-mounted drive systems.'],
    ['Shaft Mounted Speed Reducer', 'Gearbox', 'Alloy Steel', 'Conveyor systems, stone crushers, mixers, material handling lines, mining equipment, and cement plant machinery.', 'Shaft Mounted Speed Reducer, also called SMSR gearbox, mounts directly on the driven shaft to reduce speed and increase torque without extra coupling or foundation work. It is used for rugged, low-maintenance power transmission.'],
    ['Inline Helical Gearbox', 'Gearbox', 'Alloy Steel', 'Conveyors, agitators, pumps, compressors, packaging lines, ceramic machinery, and general industrial drives.', 'Inline helical gearbox uses angled helical teeth for gradual gear engagement, smoother power transfer, reduced noise, higher efficiency, and reliable torque transmission between aligned input and output shafts.'],
    ['Flange Mounted Electric Motor', 'Motors', 'Alloy Steel', 'Gearbox input drives, pumps, blowers, conveyors, machine tools, and flange-coupled industrial machinery.', 'Flange mounted electric motor is built for direct mounting to gearboxes, pumps, and machines where accurate shaft alignment, compact installation, and stable power delivery are required.']
  ],
  services: [
    ['Wrench', 'Gearbox Repairing', 'Repair support for damaged gears, worn parts, noisy running, and breakdown failures.'],
    ['Settings', 'Gearbox Fitting', 'Gearbox fitting with attention to alignment, mounting, and drive connection.'],
    ['ShieldCheck', 'Gearbox Maintenance', 'Preventive maintenance support for better gearbox life and production reliability.'],
    ['Gauge', 'Gearbox Alignment', 'Alignment checks for smoother gearbox contact, reduced wear, and stable operation.'],
    ['ShieldCheck', 'Precision Gearbox Service', 'Complete gearbox service support with cleaning, inspection, fitting, sealing and premium finishing.'],
    ['Gauge', 'Premium Gearbox Performance Tuning', 'Performance tuning for smooth power transfer, balanced running, and dependable production output.'],
    ['AlertTriangle', 'Emergency Breakdown Support', 'Fast inquiry path for urgent gearbox failures and production stoppage.'],
    ['Cog', 'Custom Gear Manufacturing', 'Custom gears from sample, drawing, size, teeth count, bore, and material need.']
  ],
  why: [
    ['Gauge', 'Precision Engineering', 'Accurate profiles, bore fitment, and practical workshop inspection.'],
    ['Users', 'Experienced Team', 'Industrial know-how for repair, fitting, manufacturing, and urgent replacement.'],
    ['Timer', 'Fast Service', 'Responsive support for factories where downtime directly affects production.'],
    ['BadgeCheck', 'Quality Materials', 'We use Alloy Steel and Brass material options for dependable industrial gear work.'],
    ['Factory', 'Industrial Expertise', 'Built around real factory conditions, machines, load, and maintenance needs.'],
    ['PackageCheck', 'Reliable Support', 'Clear inquiry flow for products, repairs, fitting, and service work.']
  ],
  industries: ['Textile Mills', 'Steel Plants', 'Plastic Extrusion', 'Packaging Lines', 'Food Processing', 'Chemical Processing', 'Conveyor Systems', 'Manufacturing Plants'],
  projects: [
    ['Cog', 'Gearbox Project', 'Helical Gear Box', 'A helical gearbox was serviced with teeth contact setting, part replacement and alignment for smooth factory production.'],
    ['Wrench', 'Gearbox Project', 'Helical Pinion', 'Helical pinion work developed from sample size with accurate bore, keyway, and tooth profile for proper gearbox matching.'],
    ['Hammer', 'Gear Manufacturing', 'Helical Pinion', 'Helical pinion replacement made for gearbox applications where accurate teeth angle, bore fitment, and smooth contact helped restore dependable machine running.'],
    ['Layers3', 'Gearbox Project', 'Worm Gear', 'Worm gear set prepared for compact speed reduction with smooth movement, proper contact, and dependable load transfer.'],
    ['Factory', 'Workshop Project', 'Fabrication Work', 'Fabrication support completed for gearbox mounting and machine fitting so the drive unit stayed stable during operation.'],
    ['Truck', 'Special Development', 'Special Part Developing', 'A special machine part was developed from sample and measurement when ready stock was not available for urgent factory use.']
  ],
  footer: {
    quickLinks: 'Quick Links',
    contactInfo: 'Contact Info'
  }
};

const dictionaries = {
  en: rawContent,
  gu: {
    nav: ['હોમ', 'પ્રોડક્ટ્સ', 'સર્વિસ', 'પ્રોજેક્ટ્સ', 'સંપર્ક'],
    filters: ['બધા', 'ગિયર', 'ગિયરબોક્સ', 'શાફ્ટ', 'સ્પ્રોકેટ્સ'],
    productsHeading: 'પ્રોડક્ટ્સ',
    mapEyebrow: 'ગૂગલ મેપ',
    company: {
      ...rawContent.company,
      heroLine: 'ઇન્ડસ્ટ્રીયલ ગિયર અને ગિયરબોક્સ રીપેરિંગ સર્વિસના ઉત્પાદક.',
      description: 'ઇન્ડસ્ટ્રીયલ ગિયર, વર્મ ગિયર, વર્મ અને હેલિકલ ગિયર, સ્પર ગિયર, સ્પાયરલ બેવલ ગિયર, ચેઇન સ્પ્રોકેટ અને ગિયરબોક્સ રીપેરિંગ સર્વિસ.'
    },
    common: {
      getQuote: 'Download Brochure',
      bookService: 'સર્વિસ બુક કરો',
      sendGearPhoto: 'ગિયર ફોટો મોકલો',
      callNow: 'હવે કોલ કરો',
      whatsappInquiry: 'વોટ્સએપ પૂછપરછ',
      inquireNow: 'પૂછપરછ કરો',
      material: 'મટિરિયલ',
      application: 'ઉપયોગ',
      submitInquiry: 'પૂછપરછ મોકલો',
      serviceInspection: 'સર્વિસ તપાસ બુક કરો',
      responseNote: 'ઝડપી માર્ગદર્શન માટે ફોટો અથવા મશીનની વિગતો શેર કરો.'
    },
    home: {
      stats: ['કસ્ટમ ગિયર ઉત્પાદન', 'રીપેર અને ફિટિંગ સપોર્ટ', 'રાજકોટ ઇન્ડસ્ટ્રીયલ વર્કશોપ'],
      excellenceEyebrow: 'ઇન્ડસ્ટ્રીયલ એક્સેલન્સ',
      excellenceTitle: 'ફેક્ટરીઓ માટે ચોકસાઇ આધારિત ઉત્પાદન પાર્ટનર.',
      excellenceText: 'ગિયર ઉત્પાદન અને ગિયરબોક્સ રીપેરિંગ સર્વિસ માટે ઇન્ડસ્ટ્રીયલ એન્જિનિયરિંગ સપોર્ટ.',
      excellencePara: 'UMIYAJI GEAR CHAKKAR ગિયર ઉત્પાદન, ગિયરબોક્સ રીપેરિંગ, ફિટિંગ, એલાઇનમેન્ટ, મેન્ટેનન્સ અને તાત્કાલિક બ્રેકડાઉન સપોર્ટ આપે છે.',
      excellenceBlocks: ['ગિયર ઉત્પાદન', 'ગિયરબોક્સ રીપેરિંગ', 'એન્જિનિયરિંગ સર્વિસ'],
      productEyebrow: 'પ્રોડક્ટ શોકેસ',
      productTitle: 'ફેક્ટરી ઉપયોગ માટે ઇન્ડસ્ટ્રીયલ ગિયર અને ટ્રાન્સમિશન પાર્ટ્સ.',
      serviceEyebrow: 'ગિયરબોક્સ સર્વિસ',
      serviceTitle: 'મહત્વના સાધનો માટે રીપેર, ફિટિંગ અને મેન્ટેનન્સ સપોર્ટ.',
      whyEyebrow: 'અમને કેમ પસંદ કરશો',
      whyTitle: 'ફેક્ટરી ગ્રેડ વિશ્વાસ અને કામ.',
      industryEyebrow: 'ઇન્ડસ્ટ્રીઝ સર્વ્ડ',
      industryTitle: 'વિવિધ સેક્ટરની પ્રોડક્શન ટીમને સપોર્ટ.',
      projectEyebrow: 'પ્રોજેક્ટ ગેલેરી',
      projectTitle: 'તાજેતરનું ઉત્પાદન, રીપેર અને ફિટિંગ કામ.',
      ctaEyebrow: 'ઝડપી પૂછપરછ',
      ctaTitle: 'ગિયરબોક્સ સપોર્ટ જોઈએ?',
      ctaText: 'ફોટો મોકલો, સમસ્યા સમજાવો અથવા કસ્ટમ ગિયર ઉત્પાદન માટે ક્વોટ માંગો.'
    },
    pages: {
      products: ['પ્રોડક્ટ્સ', 'ઇન્ડસ્ટ્રીયલ ગિયર કૅટલોગ', 'મેન્યુફેક્ચરિંગ, રીપેર રિપ્લેસમેન્ટ અને કસ્ટમ મશીનરી માટે ગિયર પ્રોડક્ટ્સ.', 'મજબૂત ફેક્ટરી મશીનો માટે ગિયર અને ટ્રાન્સમિશન પાર્ટ્સ.'],
      services: ['સર્વિસ', 'ગિયરબોક્સ રીપેર અને ઇન્ડસ્ટ્રીયલ સર્વિસ', 'ગિયરબોક્સ રીપેર, ફિટિંગ, મેન્ટેનન્સ, એલાઇનમેન્ટ, ઓવરહોલ અને પ્રીમિયમ પરફોર્મન્સ સપોર્ટ.', 'પ્રોડક્શન ચાલુ રાખવા માટે સર્વિસ સપોર્ટ.'],
      projects: ['પ્રોજેક્ટ્સ', 'ઇન્ડસ્ટ્રીયલ પ્રોજેક્ટ શોકેસ', 'ઉત્પાદન, રીપેર, ઇન્સ્ટોલેશન અને વર્કશોપ ફોટા.', 'ઇન્ડસ્ટ્રીયલ કામ અને વર્કશોપ ક્ષમતા.'],
      contact: ['સંપર્ક', 'Umiyaji Gear Chakkar નો સંપર્ક કરો', 'ગિયર ઉત્પાદન, ગિયરબોક્સ રીપેરિંગ, ફિટિંગ અને મેન્ટેનન્સ માટે વિગતો મોકલો.', 'કંપની વિગતો']
    },
    form: {
      name: 'નામ',
      customerName: 'ગ્રાહકનું નામ',
      companyName: 'કંપનીનું નામ',
      phone: 'ફોન',
      phoneNumber: 'ફોન નંબર',
      email: 'ઇમેઇલ',
      location: 'લોકેશન',
      gearboxType: 'ગિયરબોક્સ પ્રકાર',
      requirement: 'જરૂરિયાત',
      message: 'મેસેજ',
      problemDescription: 'સમસ્યાની વિગત',
      urgency: 'તાત્કાલિકતા',
      normal: 'નોર્મલ',
      urgent: 'અર્જન્ટ',
      emergency: 'ઇમર્જન્સી',
      sending: 'પૂછપરછ મોકલાઈ રહી છે...',
      sent: 'પૂછપરછ સફળતાપૂર્વક મોકલાઈ.',
      serviceSending: 'સર્વિસ તપાસ મોકલાઈ રહી છે...',
      serviceSent: 'સર્વિસ તપાસ વિનંતી સફળતાપૂર્વક મોકલાઈ.',
      error: 'હમણાં મોકલી શકાતું નથી. કૃપા કરીને કોલ અથવા વોટ્સએપ કરો.'
    },
    products: [
      ['વર્મ ગિયર', 'ગિયર', 'EN, MS, એલોય સ્ટીલ', 'ગિયરબોક્સ, કન્વેયર, લિફ્ટિંગ સિસ્ટમ.', 'કોમ્પેક્ટ પાવર ટ્રાન્સમિશન અને સ્મૂથ સ્પીડ રિડક્શન માટે ચોકસાઇવાળા વર્મ ગિયર.'],
      ['વર્મ અને હેલિકલ ગિયર', 'ગિયર', 'હાર્ડન્ડ સ્ટીલ', 'ટેક્સટાઇલ, પેકેજિંગ, પ્રોસેસ મશીનરી.', 'શાંત ઓપરેશન અને વિશ્વસનીય ટોર્ક ટ્રાન્સફર માટે મજબૂત ગિયર સેટ.'],
      ['સ્પર ગિયર', 'ગિયર', 'MS, EN સિરીઝ, એલોય', 'મશીન ટૂલ્સ, રોલર્સ, પંપ.', 'રિપ્લેસમેન્ટ કામ માટે સીધા કટવાળા વિશ્વસનીય ગિયર.'],
      ['સ્પાયરલ બેવલ ગિયર', 'ગિયર', 'એલોય સ્ટીલ', 'રાઇટ એંગલ ડ્રાઇવ, પ્લાન્ટ મશીનરી.', 'એંગ્યુલર ટ્રાન્સમિશન માટે મજબૂત બેવલ ગિયર.'],
      ['ચેઇન સ્પ્રોકેટ્સ', 'સ્પ્રોકેટ્સ', 'MS/EN સ્ટીલ', 'ચેઇન ડ્રાઇવ, કન્વેયર, એગ્રીકલ્ચર.', 'ચોક્કસ ટૂથ પ્રોફાઇલ સાથે કસ્ટમ સ્પ્રોકેટ્સ.'],
      ['ગિયર શાફ્ટ', 'શાફ્ટ્સ', 'EN8/EN24/કસ્ટમ', 'ગિયરબોક્સ એસેમ્બલી અને કપલિંગ.', 'ડ્રોઇંગ, સેમ્પલ અથવા મશીનની જરૂર મુજબ મશીન કરેલા ગિયર શાફ્ટ.'],
      ['નવું ગિયરબોક્સ', 'ગિયરબોક્સ', 'ઇન્ડસ્ટ્રીયલ ગ્રેડ', 'મેન્યુફેક્ચરિંગ લાઇન અને હેવી ડ્રાઇવ.', 'વિશ્વસનીય પાવર ટ્રાન્સફર માટે નવા ગિયરબોક્સ સપોર્ટ.'],
      ['કસ્ટમ ઇન્ડસ્ટ્રીયલ ગિયર', 'ગિયર', 'જરૂર મુજબ', 'બ્રેકડાઉન, રિપ્લેસમેન્ટ, કસ્ટમ બિલ્ડ.', 'સેમ્પલ, ડ્રોઇંગ અને માપ મુજબ ખાસ ગિયર.']
    ],
    services: [
      ['Wrench', 'ગિયરબોક્સ રીપેરિંગ', 'ડેમેજ ગિયર, ઘસાયેલા પાર્ટ્સ, અવાજ અને બ્રેકડાઉન માટે રીપેર સપોર્ટ.'],
      ['Settings', 'ગિયરબોક્સ ફિટિંગ', 'એલાઇનમેન્ટ, માઉન્ટિંગ અને ડ્રાઇવ કનેક્શન સાથે ગિયરબોક્સ ફિટિંગ.'],
      ['ShieldCheck', 'ગિયરબોક્સ મેન્ટેનન્સ', 'ગિયરબોક્સ લાઇફ અને પ્રોડક્શન વિશ્વસનીયતા માટે પ્રિવેન્ટિવ મેન્ટેનન્સ.'],
      ['Gauge', 'ગિયર એલાઇનમેન્ટ', 'સ્મૂથ કોન્ટેક્ટ અને ઓછા વેર માટે એલાઇનમેન્ટ ચેક.'],
      ['ShieldCheck', 'પ્રીમિયમ ગિયરબોક્સ ઓવરહોલ', 'ક્લીનિંગ, ઇન્સ્પેક્શન, ફિટિંગ અને પ્રીમિયમ ફિનિશિંગ સાથે સંપૂર્ણ ગિયરબોક્સ ઓવરહોલ સપોર્ટ.'],
      ['Gauge', 'પ્રીમિયમ ગિયરબોક્સ પરફોર્મન્સ ટ્યુનિંગ', 'સ્મૂથ પાવર ટ્રાન્સફર, બેલેન્સ્ડ રનિંગ અને વિશ્વસનીય પ્રોડક્શન આઉટપુટ માટે પરફોર્મન્સ ટ્યુનિંગ.'],
      ['AlertTriangle', 'ઇમર્જન્સી બ્રેકડાઉન સપોર્ટ', 'તાત્કાલિક ગિયરબોક્સ ફેલ્યોર માટે ઝડપી પૂછપરછ માર્ગ.'],
      ['Cog', 'કસ્ટમ ગિયર ઉત્પાદન', 'સેમ્પલ, ડ્રોઇંગ, સાઇઝ, ટીથ કાઉન્ટ, બોર અને મટિરિયલ મુજબ કસ્ટમ ગિયર.']
    ],
    why: [
      ['Gauge', 'ચોકસાઇ એન્જિનિયરિંગ', 'ચોક્કસ પ્રોફાઇલ, બોર ફિટમેન્ટ અને વર્કશોપ તપાસ.'],
      ['Users', 'અનુભવી ટીમ', 'રીપેર, ફિટિંગ અને ઉત્પાદન માટે ઇન્ડસ્ટ્રીયલ અનુભવ.'],
      ['Timer', 'ઝડપી સર્વિસ', 'ફેક્ટરી downtime ઘટાડવા માટે જવાબદાર સપોર્ટ.'],
      ['BadgeCheck', 'ગુણવત્તાવાળું મટિરિયલ', 'MS, EN સિરીઝ, એલોય સ્ટીલ અને હાર્ડન્ડ મટિરિયલ વિકલ્પો.'],
      ['Factory', 'ઇન્ડસ્ટ્રીયલ એક્સપર્ટિઝ', 'વાસ્તવિક ફેક્ટરી કન્ડિશન, મશીન લોડ અને મેન્ટેનન્સ જરૂરિયાત પ્રમાણે કામ.'],
      ['PackageCheck', 'વિશ્વસનીય સપોર્ટ', 'પ્રોડક્ટ, રીપેર, ફિટિંગ અને સર્વિસ કામ માટે સરળ પૂછપરછ.']
    ],
    industries: ['ટેક્સટાઇલ', 'સિમેન્ટ', 'સ્ટીલ', 'કેમિકલ', 'પ્લાસ્ટિક', 'પેકેજિંગ', 'ફૂડ ઇન્ડસ્ટ્રી', 'મેન્યુફેક્ચરિંગ પ્લાન્ટ્સ'],
    projects: [
      ['Cog', 'ગિયર ઉત્પાદન પ્રોજેક્ટ્સ', 'કસ્ટમ વર્મ ગિયર સેટ', 'સ્મૂથ ગિયરબોક્સ મોશન માટે સેમ્પલ આધારિત ઉત્પાદન.'],
      ['Wrench', 'ગિયરબોક્સ પ્રોજેક્ટ', 'હેલિકલ પિનિયન', 'સેમ્પલ સાઇઝ પરથી સચોટ બોર, કી-વે અને ટૂથ પ્રોફાઇલ સાથે બનાવેલ હેલિકલ પિનિયન.'],
      ['Hammer', 'ઇન્ડસ્ટ્રીયલ ઇન્સ્ટોલેશન પ્રોજેક્ટ્સ', 'ડ્રાઇવ યુનિટ ફિટિંગ', 'પ્રોડક્શન મશીનરી માટે ગિયરબોક્સ ફિટિંગ અને ડ્રાઇવ એલાઇનમેન્ટ.'],
      ['Layers3', 'બિફોર/આફ્ટર રીપેર શોકેસ', 'ડેમેજ ગિયર રિકવરી', 'ફેક્ટરી બ્રેકડાઉન સપોર્ટ માટે રીપેર વર્કફ્લો.'],
      ['Factory', 'વર્કશોપ ગેલેરી', 'મશીનિંગ અને ઇન્સ્પેક્શન', 'લેથ, ગિયર કટિંગ, ફિટિંગ અને તપાસ કામ.'],
      ['Truck', 'મેન્યુફેક્ચરિંગ વર્ક કાર્ડ્સ', 'સ્પ્રોકેટ બેચ વર્ક', 'કન્વેયર અને ચેઇન ડ્રાઇવ માટે બેચ પ્રોડક્શન.']
    ],
    footer: { quickLinks: 'ઝડપી લિંક્સ', contactInfo: 'સંપર્ક માહિતી' }
  },
  hi: {
    nav: ['होम', 'प्रोडक्ट्स', 'सर्विस', 'प्रोजेक्ट्स', 'संपर्क'],
    filters: ['सभी', 'गियर', 'गियरबॉक्स', 'शाफ्ट', 'स्प्रॉकेट्स'],
    productsHeading: 'प्रोडक्ट्स',
    mapEyebrow: 'गूगल मैप',
    company: {
      ...rawContent.company,
      heroLine: 'इंडस्ट्रियल गियर और गियरबॉक्स रिपेयरिंग सर्विस के निर्माता.',
      description: 'इंडस्ट्रियल गियर, वर्म गियर, वर्म और हेलिकल गियर, स्पर गियर, स्पाइरल बेवल गियर, चेन स्प्रॉकेट और गियरबॉक्स रिपेयरिंग सर्विस.'
    },
    common: {
      getQuote: 'Download Brochure',
      bookService: 'सर्विस बुक करें',
      sendGearPhoto: 'गियर फोटो भेजें',
      callNow: 'अभी कॉल करें',
      whatsappInquiry: 'व्हाट्सऐप पूछताछ',
      inquireNow: 'पूछताछ करें',
      material: 'मटेरियल',
      application: 'उपयोग',
      submitInquiry: 'पूछताछ भेजें',
      serviceInspection: 'सर्विस जांच बुक करें',
      responseNote: 'तेज मार्गदर्शन के लिए फोटो या मशीन डिटेल शेयर करें.'
    },
    home: {
      stats: ['कस्टम गियर निर्माण', 'रिपेयर और फिटिंग सपोर्ट', 'राजकोट इंडस्ट्रियल वर्कशॉप'],
      excellenceEyebrow: 'इंडस्ट्रियल एक्सीलेंस',
      excellenceTitle: 'फैक्ट्रियों के लिए प्रिसिजन-फर्स्ट मैन्युफैक्चरिंग पार्टनर.',
      excellenceText: 'गियर निर्माण और गियरबॉक्स रिपेयरिंग सर्विस के लिए इंडस्ट्रियल इंजीनियरिंग सपोर्ट.',
      excellencePara: 'UMIYAJI GEAR CHAKKAR गियर निर्माण, गियरबॉक्स रिपेयरिंग, फिटिंग, अलाइनमेंट, मेंटेनेंस और अर्जेंट ब्रेकडाउन सपोर्ट देता है.',
      excellenceBlocks: ['गियर निर्माण', 'गियरबॉक्स रिपेयरिंग', 'इंजीनियरिंग सर्विस'],
      productEyebrow: 'प्रोडक्ट शोकेस',
      productTitle: 'फैक्टरी उपयोग के लिए इंडस्ट्रियल गियर और ट्रांसमिशन पार्ट्स.',
      serviceEyebrow: 'गियरबॉक्स सर्विस',
      serviceTitle: 'महत्वपूर्ण उपकरणों के लिए रिपेयर, फिटिंग और मेंटेनेंस सपोर्ट.',
      whyEyebrow: 'हमें क्यों चुनें',
      whyTitle: 'फैक्टरी-ग्रेड भरोसा और काम.',
      industryEyebrow: 'इंडस्ट्रीज सर्व्ड',
      industryTitle: 'कई सेक्टर की प्रोडक्शन टीमों को सपोर्ट.',
      projectEyebrow: 'प्रोजेक्ट गैलरी',
      projectTitle: 'हाल का निर्माण, रिपेयर और फिटिंग काम.',
      ctaEyebrow: 'क्विक इन्क्वायरी',
      ctaTitle: 'गियरबॉक्स सपोर्ट चाहिए?',
      ctaText: 'फोटो भेजें, समस्या बताएं या कस्टम गियर निर्माण के लिए कोट मांगें.'
    },
    pages: {
      products: ['प्रोडक्ट्स', 'इंडस्ट्रियल गियर कैटलॉग', 'मैन्युफैक्चरिंग, रिपेयर रिप्लेसमेंट और कस्टम मशीनरी के लिए गियर प्रोडक्ट्स.', 'मजबूत फैक्टरी मशीनों के लिए गियर और ट्रांसमिशन पार्ट्स.'],
      services: ['सर्विस', 'गियरबॉक्स रिपेयर और इंडस्ट्रियल सर्विस', 'गियरबॉक्स रिपेयर, फिटिंग, मेंटेनेंस, अलाइनमेंट, ओवरहॉल और प्रीमियम परफॉर्मेंस सपोर्ट.', 'प्रोडक्शन जारी रखने के लिए सर्विस सपोर्ट.'],
      projects: ['प्रोजेक्ट्स', 'इंडस्ट्रियल प्रोजेक्ट शोकेस', 'निर्माण, रिपेयर, इंस्टॉलेशन और वर्कशॉप फोटो.', 'इंडस्ट्रियल काम और वर्कशॉप क्षमता.'],
      contact: ['संपर्क', 'Umiyaji Gear Chakkar से संपर्क करें', 'गियर निर्माण, गियरबॉक्स रिपेयरिंग, फिटिंग और मेंटेनेंस के लिए डिटेल भेजें.', 'कंपनी विवरण']
    },
    form: {
      name: 'नाम',
      customerName: 'ग्राहक नाम',
      companyName: 'कंपनी नाम',
      phone: 'फोन',
      phoneNumber: 'फोन नंबर',
      email: 'ईमेल',
      location: 'लोकेशन',
      gearboxType: 'गियरबॉक्स टाइप',
      requirement: 'जरूरत',
      message: 'मैसेज',
      problemDescription: 'समस्या विवरण',
      urgency: 'अर्जेंसी',
      normal: 'नॉर्मल',
      urgent: 'अर्जेंट',
      emergency: 'इमरजेंसी',
      sending: 'पूछताछ भेजी जा रही है...',
      sent: 'पूछताछ सफलतापूर्वक भेजी गई.',
      serviceSending: 'सर्विस जांच भेजी जा रही है...',
      serviceSent: 'सर्विस जांच अनुरोध सफलतापूर्वक भेजा गया.',
      error: 'अभी भेजा नहीं जा सका. कृपया कॉल या व्हाट्सऐप करें.'
    },
    products: [
      ['वर्म गियर', 'गियर', 'EN, MS, एलॉय स्टील', 'गियरबॉक्स, कन्वेयर, लिफ्टिंग सिस्टम.', 'कॉम्पैक्ट पावर ट्रांसमिशन और स्मूथ स्पीड रिडक्शन के लिए प्रिसिजन वर्म गियर.'],
      ['वर्म और हेलिकल गियर', 'गियर', 'हार्डन्ड स्टील', 'टेक्सटाइल, पैकेजिंग, प्रोसेस मशीनरी.', 'शांत ऑपरेशन और भरोसेमंद टॉर्क ट्रांसफर के लिए मजबूत गियर सेट.'],
      ['स्पर गियर', 'गियर', 'MS, EN सीरीज, एलॉय', 'मशीन टूल्स, रोलर्स, पंप.', 'रिप्लेसमेंट काम के लिए सीधे कट वाले भरोसेमंद गियर.'],
      ['स्पाइरल बेवल गियर', 'गियर', 'एलॉय स्टील', 'राइट एंगल ड्राइव, प्लांट मशीनरी.', 'एंगुलर ट्रांसमिशन के लिए मजबूत बेवल गियर.'],
      ['चेन स्प्रॉकेट्स', 'स्प्रॉकेट्स', 'MS/EN स्टील', 'चेन ड्राइव, कन्वेयर, एग्रीकल्चर.', 'सटीक टूथ प्रोफाइल वाले कस्टम स्प्रॉकेट्स.'],
      ['गियर शाफ्ट', 'शाफ्ट्स', 'EN8/EN24/कस्टम', 'गियरबॉक्स असेंबली और कपलिंग.', 'ड्रॉइंग, सैंपल या मशीन जरूरत के अनुसार मशीन्ड गियर शाफ्ट.'],
      ['नया गियरबॉक्स', 'गियरबॉक्स', 'इंडस्ट्रियल ग्रेड', 'मैन्युफैक्चरिंग लाइन और हेवी ड्राइव.', 'भरोसेमंद पावर ट्रांसफर के लिए नया गियरबॉक्स सपोर्ट.'],
      ['कस्टम इंडस्ट्रियल गियर', 'गियर', 'जरूरत अनुसार', 'ब्रेकडाउन, रिप्लेसमेंट, कस्टम बिल्ड.', 'सैंपल, ड्रॉइंग और माप के अनुसार स्पेशल गियर.']
    ],
    services: [
      ['Wrench', 'गियरबॉक्स रिपेयरिंग', 'डैमेज गियर, घिसे पार्ट्स, आवाज और ब्रेकडाउन के लिए रिपेयर सपोर्ट.'],
      ['Settings', 'गियरबॉक्स फिटिंग', 'अलाइनमेंट, माउंटिंग और ड्राइव कनेक्शन के साथ गियरबॉक्स फिटिंग.'],
      ['ShieldCheck', 'गियरबॉक्स मेंटेनेंस', 'गियरबॉक्स लाइफ और प्रोडक्शन भरोसे के लिए प्रिवेंटिव मेंटेनेंस.'],
      ['Gauge', 'गियर अलाइनमेंट', 'स्मूथ कॉन्टैक्ट और कम वियर के लिए अलाइनमेंट चेक.'],
      ['ShieldCheck', 'प्रीमियम गियरबॉक्स ओवरहॉल', 'क्लीनिंग, इंस्पेक्शन, फिटिंग और प्रीमियम फिनिशिंग के साथ पूरा गियरबॉक्स ओवरहॉल सपोर्ट.'],
      ['Gauge', 'प्रीमियम गियरबॉक्स परफॉर्मेंस ट्यूनिंग', 'स्मूथ पावर ट्रांसफर, बैलेंस्ड रनिंग और भरोसेमंद प्रोडक्शन आउटपुट के लिए परफॉर्मेंस ट्यूनिंग.'],
      ['AlertTriangle', 'इमरजेंसी ब्रेकडाउन सपोर्ट', 'तत्काल गियरबॉक्स फेल्योर के लिए तेज पूछताछ मार्ग.'],
      ['Cog', 'कस्टम गियर निर्माण', 'सैंपल, ड्रॉइंग, साइज, टीथ काउंट, बोर और मटेरियल अनुसार कस्टम गियर.']
    ],
    why: [
      ['Gauge', 'प्रिसिजन इंजीनियरिंग', 'सटीक प्रोफाइल, बोर फिटमेंट और वर्कशॉप जांच.'],
      ['Users', 'अनुभवी टीम', 'रिपेयर, फिटिंग और निर्माण के लिए इंडस्ट्रियल अनुभव.'],
      ['Timer', 'तेज सर्विस', 'फैक्टरी downtime कम करने के लिए जिम्मेदार सपोर्ट.'],
      ['BadgeCheck', 'क्वालिटी मटेरियल', 'MS, EN सीरीज, एलॉय स्टील और हार्डन्ड मटेरियल विकल्प.'],
      ['Factory', 'इंडस्ट्रियल एक्सपर्टीज', 'वास्तविक फैक्टरी कंडीशन, मशीन लोड और मेंटेनेंस जरूरत के अनुसार काम.'],
      ['PackageCheck', 'भरोसेमंद सपोर्ट', 'प्रोडक्ट, रिपेयर, फिटिंग और सर्विस काम के लिए आसान पूछताछ.']
    ],
    industries: ['टेक्सटाइल', 'सीमेंट', 'स्टील', 'केमिकल', 'प्लास्टिक', 'पैकेजिंग', 'फूड इंडस्ट्री', 'मैन्युफैक्चरिंग प्लांट्स'],
    projects: [
      ['Cog', 'गियर निर्माण प्रोजेक्ट्स', 'कस्टम वर्म गियर सेट', 'स्मूथ गियरबॉक्स मोशन के लिए सैंपल आधारित निर्माण.'],
      ['Wrench', 'गियरबॉक्स प्रोजेक्ट', 'हेलिकल पिनियन', 'सैंपल साइज से सटीक बोर, की-वे और टूथ प्रोफाइल के साथ तैयार किया गया हेलिकल पिनियन।'],
      ['Hammer', 'इंडस्ट्रियल इंस्टॉलेशन प्रोजेक्ट्स', 'ड्राइव यूनिट फिटिंग', 'प्रोडक्शन मशीनरी के लिए गियरबॉक्स फिटिंग और ड्राइव अलाइनमेंट.'],
      ['Layers3', 'बिफोर/आफ्टर रिपेयर शोकेस', 'डैमेज गियर रिकवरी', 'फैक्टरी ब्रेकडाउन सपोर्ट के लिए रिपेयर वर्कफ्लो.'],
      ['Factory', 'वर्कशॉप गैलरी', 'मशीनिंग और इंस्पेक्शन', 'लेथ, गियर कटिंग, फिटिंग और जांच काम.'],
      ['Truck', 'मैन्युफैक्चरिंग वर्क कार्ड्स', 'स्प्रॉकेट बैच वर्क', 'कन्वेयर और चेन ड्राइव के लिए बैच प्रोडक्शन.']
    ],
    footer: { quickLinks: 'क्विक लिंक्स', contactInfo: 'संपर्क जानकारी' }
  }
};

function hydrate(content) {
  const baseProducts = content.products.length >= rawContent.products.length ? content.products : rawContent.products;
  const industryList = ['Textile Mills', 'Steel Plants', 'Plastic Extrusion', 'Packaging Lines', 'Food Processing', 'Chemical Processing', 'Conveyor Systems', 'Manufacturing Plants'];
  const productOverrides = {
    2: {
      title: 'Helical Pinion',
      group: 'Gear',
      groupKey: 'Gear',
      material: 'Alloy Steel',
      application: 'Machine tools, rollers, pumps, and gearbox assemblies.',
      description: 'Helical pinion manufactured from alloy steel for smooth tooth contact, low-noise running, strong torque transfer, and dependable replacement work in industrial gearbox applications.'
    },
    4: {
      title: 'Industrial Gearbox Service',
      group: 'Gearbox',
      groupKey: 'Gearbox',
      material: 'Alloy Steel',
      application: 'Large gearbox repair, fitting, inspection and maintenance.',
      description: 'Heavy-duty gearbox service for large industrial drives, load-bearing machines, and production equipment.'
    },
    6: {
      title: 'Motor Mounted Gearbox',
      group: 'Gearbox',
      groupKey: 'Gearbox',
      material: 'Alloy Steel',
      application: 'Motor-mounted drives, manufacturing lines, and heavy equipment.',
      description: 'Motor mounted gearbox support for stable power transfer and dependable factory operation.'
    }
  };
  const materialOverrides = ['Brass', 'Alloy Steel', 'Alloy Steel', 'Alloy Steel', 'Alloy Steel', 'Alloy Steel', 'Alloy Steel', 'Alloy Steel', 'Alloy Steel', 'Alloy Steel', 'Alloy Steel', 'Alloy Steel'];
  const projectOverrides = {
    2: {
      category: 'Project',
      title: 'Worm Gear Set',
      text: 'Worm gear set prepared for compact speed reduction with smooth movement, proper contact, and dependable load transfer.',
      image: '/images/gearbox/worm-gear-set.webp'
    },
    5: {
      category: 'Special Development',
      title: 'Special Part Developing',
      text: 'A special machine part was developed from sample and measurement when ready stock was not available for urgent factory use.'
    }
  };
  const whyOverrides = {
    3: {
      text: 'We use Alloy Steel and Brass material options for dependable industrial gear work.'
    }
  };

  return {
    ...content,
    home: {
      ...content.home,
      industryTitle: 'Supporting gearbox-driven production teams across key sectors.'
    },
    filters: ['All', 'Gear', 'Gearbox', 'Shafts', 'Motors'],
    industries: industryList,
    products: baseProducts.map(([title, group, material, application, description], index) => ({
      title: productOverrides[index]?.title || title,
      group: productOverrides[index]?.group || group,
      groupKey: productOverrides[index]?.groupKey || group,
      material: materialOverrides[index] || productOverrides[index]?.material || material,
      application: productOverrides[index]?.application || application,
      description: productOverrides[index]?.description || description,
      image: productImages[index % productImages.length]
    })),
    services: content.services.map(([icon, title, text]) => ({ icon: icons[icon], title, text })),
    why: content.why.map(([icon, title, text], index) => ({ icon: icons[icon], title, text: whyOverrides[index]?.text || text })),
    projects: content.projects.map(([icon, category, title, text], index) => ({
      icon: icons[icon],
      category: projectOverrides[index]?.category || category,
      title: projectOverrides[index]?.title || title,
      text: projectOverrides[index]?.text || text,
      image: projectOverrides[index]?.image || projectImages[index % projectImages.length]
    }))
  };
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => localStorage.getItem('ugc-language') || 'en');
  const selected = dictionaries[language] ? language : 'en';
  const value = useMemo(() => ({
    language: selected,
    setLanguage: (next) => {
      const safeNext = dictionaries[next] ? next : 'en';
      localStorage.setItem('ugc-language', safeNext);
      setLanguageState(safeNext);
    },
    content: hydrate(dictionaries[selected])
  }), [selected]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
