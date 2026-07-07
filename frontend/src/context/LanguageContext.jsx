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
  header: {
    sales: 'Sales',
    support: 'Support',
    tagline: 'Serving Gearbox Service Across Saurashtra',
    subtitle1: 'Industrial Gear Manufacturing',
    subtitle2: 'Gearbox Repairing & Fitting'
  },
  home: {
    heroKicker: 'Serving Gearbox Service Across Saurashtra',
    loadingGearbox: 'Loading gearbox...',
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
    contactInfo: 'Contact Info',
    developedBy: 'Developed by',
    privacyPolicy: 'Privacy Policy',
    termsAndConditions: 'Terms & Conditions',
    trustItems: [
      ['Quality Assured', 'High quality products built to last.'],
      ['Precision Engineering', 'Advanced technology for high precision.'],
      ['Expert Support', 'Skilled team support for repair and fitting.'],
      ['Timely Delivery', 'On-time delivery, every time.']
    ]
  },
  contact: {
    eyebrow: 'Contact Us',
    title: 'Send your gear or gearbox requirement.',
    inquiryType: 'Workshop Inquiry',
    inquiryTitle: 'Share requirement details',
    inquiryText: 'Add contact, machine issue, size or sample details.',
    whatsappPhoto: 'WhatsApp Photo',
    requirementTitle: 'Work Requirement',
    selectOne: 'Select one',
    contactDetails: 'Contact Details',
    namePlaceholder: 'Your name',
    phonePlaceholder: '+91 phone number',
    companyPlaceholder: 'Company / workshop name',
    locationPlaceholder: 'City / industrial area',
    machineDetails: 'Machine Details',
    requirementPlaceholder: 'Gear, gearbox, shaft, heavy gearbox service...',
    messagePlaceholder: 'Machine type, gear teeth, bore size, OD, service requirement, quantity, urgency, or sample/drawing details.',
    photoNote: 'Photos help us understand fitment and quotation faster.',
    sendPhoto: 'Send Photo',
    locationEyebrow: 'Workshop Location',
    locationTitle: 'Visit the Rajkot workshop.',
    openMaps: 'Open Google Maps',
    callBeforeVisit: 'Call Before Visit',
    requirementTypes: {
      newGear: 'New Gear',
      gearboxRepair: 'Gearbox Repair',
      fitting: 'Fitting',
      maintenance: 'Maintenance',
      emergency: 'Emergency'
    },
    processSteps: [
      ['01', 'Send requirement'],
      ['02', 'Share photo / size'],
      ['03', 'Get callback']
    ],
    trustSignals: [
      'After Service Direct Workshop Support',
      'Gearbox repair + fitting',
      'Custom gear manufacturing'
    ]
  }
};

const dictionaries = {
  en: rawContent,
  gu: {
    nav: ['હોમ', 'પ્રોડક્ટ્સ', 'સર્વિસ', 'પ્રોજેક્ટ્સ', 'સંપર્ક'],
    filters: ['બધા', 'ગિયર', 'ગિયરબોક્સ', 'શાફ્ટ', 'મોટર'],
    productsHeading: 'પ્રોડક્ટ્સ',
    mapEyebrow: 'ગૂગલ મેપ',
    company: {
      ...rawContent.company,
      heroLine: 'ઇન્ડસ્ટ્રિયલ ગિયર્સના ઉત્પાદકો અને ગિયરબોક્સ રિપેરિંગ સર્વિસ.',
      description: 'ઉમિયાજી ગિયર ચક્કર એ રાજકોટ સ્થિત ઇન્ડસ્ટ્રિયલ ગિયર ઉત્પાદક અને વર્મ ગિયર, હેલિકલ ગિયર, પિનિયન, ગિયર શાફ્ટ, ગિયરબોક્સ રિપેરિંગ, ફિટિંગ, મેઇન્ટેનન્સ અને કસ્ટમ ગિયર કામ માટેની ગિયરબોક્સ સર્વિસ વર્કશોપ છે.'
    },
    common: {
      getQuote: 'બ્રોશર ડાઉનલોડ કરો',
      bookService: 'સર્વિસ બુક કરો',
      sendGearPhoto: 'ગિયરનો ફોટો મોકલો',
      callNow: 'હમણાં કોલ કરો',
      whatsappInquiry: 'વોટ્સએપ પૂછપરછ',
      inquireNow: 'પૂછપરછ કરો',
      material: 'મટીરીયલ',
      application: 'ઉપયોગ',
      submitInquiry: 'પૂછપરછ સબમિટ કરો',
      serviceInspection: 'સર્વિસ ઇન્સ્પેક્શન બુક કરો',
      responseNote: 'ઝડપી માર્ગદર્શન માટે મશીનની વિગત અથવા ફોટો શેર કરો.'
    },
    header: {
      sales: 'સેલ્સ',
      support: 'સપોર્ટ',
      tagline: 'સમગ્ર સૌરાષ્ટ્રમાં ગિયરબોક્સ સર્વિસ પૂરી પાડતી વિશ્વાસપાત્ર પેઢી',
      subtitle1: 'ઇન્ડસ્ટ્રિયલ ગિયર મેન્યુફેક્ચરિંગ',
      subtitle2: 'ગિયરબોક્સ રિપેરિંગ અને ફિટિંગ'
    },
    home: {
      heroKicker: 'રાજકોટ ગિયર મેન્યુફેક્ચરર',
      loadingGearbox: 'ગિયરબોક્સ લોડ થઈ રહ્યું છે...',
      stats: ['કસ્ટમ ગિયર ઉત્પાદન', 'રિપેયરીંગ અને ફિટિંગ સપોર્ટ', 'રાજકોટ ઇન્ડસ્ટ્રિયલ વર્કશોપ'],
      excellenceEyebrow: 'ઇન્ડસ્ટ્રિયલ એક્સેલન્સ',
      excellenceTitle: 'ફેક્ટરીઓ માટે પ્રિસિઝન-ફર્સ્ટ મેન્યુફેક્ચરિંગ પાર્ટનર.',
      excellenceText: 'રાજકોટમાં ગિયર ઉત્પાદન, ગિયરબોક્સ સર્વિસ અને ગિયરબોક્સ રિપેરિંગ માટે ઇન્ડસ્ટ્રિયલ એન્જિનિયરિંગ સપોર્ટ.',
      excellencePara: 'UMIYAJI GEAR CHAKKAR ફેક્ટરીઓને ગિયર ઉત્પાદન, ગિયરબોક્સ સર્વિસ, ગિયરબોક્સ રિપેરિંગ, ફિટિંગ, અલાઇનમેન્ટ, મેઇન્ટેનન્સ અને અર્જન્ટ બ્રેકડાઉન સપોર્ટ પૂરો પાડે છે. અમારું કામ વર્કશોપ પ્રક્રિયા અને યોગ્ય મટીરીયલ દ્વારા શ્રેષ્ઠ સર્વિસ પર કેન્દ્રિત છે.',
      excellenceBlocks: ['ગિયર ઉત્પાદન', 'ગિયરબોક્સ રિપેરિંગ', 'એન્જિનિયરિંગ સર્વિસિસ'],
      productEyebrow: 'પ્રોડક્ટ શોકેસ',
      productTitle: 'ફેક્ટરીના ઉપયોગ માટે બનેલા ઇન્ડસ્ટ્રિયલ ગિયર્સ અને ટ્રાન્સમિશન પાર્ટ્સ.',
      serviceEyebrow: 'ગિયરબોક્સ સર્વિસિસ',
      serviceTitle: 'મહત્વના સાધનો માટે રિપેયરીંગ, ફિટિંગ અને મેઇન્ટેનન્સ સપોર્ટ.',
      whyEyebrow: 'અમને શા માટે પસંદ કરવા',
      whyTitle: 'ફેક્ટરી-ગ્રેડ વિશ્વાસ અને ચોકસાઈ.',
      industryEyebrow: 'અમે જે ઇન્ડસ્ટ્રીઝને સર્વિસ આપીએ છીએ',
      industryTitle: 'મુખ્ય ક્ષેત્રોમાં પ્રોડક્શન ટીમોને સપોર્ટ પૂરો પાડવો.',
      projectEyebrow: 'પ્રોજેક્ટ ગેલેરી',
      projectTitle: 'તાજેતરનું મેન્યુફેક્ચરિંગ, રિપેર અને ફિટિંગ કામ.',
      ctaEyebrow: 'ઝડપી પૂછપરછ',
      ctaTitle: 'ગિયરબોક્સ સપોર્ટની જરૂર છે?',
      ctaText: 'ફોટો મોકલો, તમારી સમસ્યા જણાવો, અથવા કસ્ટમ ગિયર ઉત્પાદન માટે કોટેશનની વિનંતી કરો.'
    },
    pages: {
      products: ['પ્રોડક્ટ્સ', 'ઇન્ડસ્ટ્રિયલ ગિયર કેટલોગ', 'મેન્યુફેક્ચરિંગ, રિપેર રિપ્લેસમેન્ટ, ગિયરબોક્સ કામ અને કસ્ટમ મશીનરી એપ્લિકેશન માટે પ્રિસિઝન ગિયર પ્રોડક્ટ્સ.', 'ફેક્ટરી મશીનો માટે મજબૂત ગિયર અને ટ્રાન્સમિશન પાર્ટ્સ.'],
      services: ['સર્વિસિસ', 'ગિયરબોક્સ રિપેર અને ઇન્ડસ્ટ્રિયલ સર્વિસિસ', 'ગિયરબોક્સ રિપેર, ફિટિંગ, મેઇન્ટેનન્સ, અલાઇનમેન્ટ અને ગિયરબોક્સ પરફોર્મન્સ માટે શ્રેષ્ઠ સર્વિસ સપોર્ટ.', 'પ્રોડક્શન ચાલુ રાખવા માટે સર્વિસ સપોર્ટ.'],
      projects: ['પ્રોજેક્ટ્સ', 'ઇન્ડસ્ટ્રિયલ પ્રોજેક્ટ શોકેસ', 'મેન્યુફેક્ચરિંગ, રિપેર, ઇન્સ્ટોલેશન, બિફોર/આફ્ટર કામ અને વર્કશોપ પ્રક્રિયાના ફોટા.', 'ઇન્ડસ્ટ્રિયલ કામ અને વર્કશોપ ક્ષમતા.'],
      contact: ['સંપર્ક', 'ઉમિયાજી ગિયર ચક્કરનો સંપર્ક કરો', 'ગિયર ઉત્પાદન, ગિયરબોક્સ રિપેરિંગ, ફિટિંગ અને મેઇન્ટેનન્સની જરૂરિયાતો મોકલો.', 'કંપનીની વિગતો']
    },
    form: {
      name: 'નામ',
      customerName: 'ગ્રાહકનું નામ',
      companyName: 'કંપનીનું નામ',
      phone: 'ફોન',
      phoneNumber: 'ફોન નંબર',
      email: 'ઇમેઇલ',
      location: 'સ્થળ',
      gearboxType: 'ગિયરબોક્સનો પ્રકાર',
      requirement: 'જરૂરિયાત',
      message: 'સંદેશ',
      problemDescription: 'સમસ્યાનું વર્ણન',
      urgency: 'તાકીદ',
      normal: 'સામાન્ય',
      urgent: 'તાકીદનું',
      emergency: 'ઇમરજન્સી',
      sending: 'પૂછપરછ મોકલી રહ્યા છીએ...',
      sent: 'પૂછપરછ સફળતાપૂર્વક સબમિટ થઈ ગઈ.',
      serviceSending: 'સર્વિસ ઇન્સ્પેક્શન સબमિટ કરી રહ્યા છીએ...',
      serviceSent: 'સર્વિસ ઇન્સ્પેક્શન વિનંતી સફળતાપૂર્વક સબમિટ થઈ ગઈ.',
      error: 'અત્યારે સબમિટ કરી શકાય તેમ નથી. કૃપા કરીને અમને કોલ અથવા વોટ્સએપ કરો.'
    },
    products: [
      ['વર્મ ગિયર સેટ', 'ગિયર', 'બ્રાસ', 'ગિયરબોક્સ, કન્વેયર્સ, લિફ્ટિંગ સિસ્ટમ્સ.', 'કમ્પેક્ટ પાવર ટ્રાન્સમિશન અને સ્મૂધ સ્પીડ રિડક્શન માટે પ્રિસિઝન વર્મ ગિયર સેટ.'],
      ['એક્સ્ટ્રુડર હેલિકલ ગિયરબોક્સ', 'ગિયરબોક્સ', 'એલોય સ્ટીલ', 'પ્લાસ્ટિક એક્સ્ટ્રુઝન, પ્રોસેસ મશીનરી, હેવી-ડ્યુટી ડ્રાઇવ્સ.', 'સ્થિર ટોર્ક ટ્રાન્સફર અને સતત ઇન્ડસ્ટ્રિયલ રનિંગ માટે બનાવેલ હેવી-ડ્યુટી હેલિકલ ગિયરબોક્સ.'],
      ['હેલિકલ પિનિયન', 'ગિયર', 'એલોય સ્ટીલ', 'મશીન ટુલ્સ, રોલર્સ, પંપ.', 'ઇન્ડસ્ટ્રિયલ ગિયરબોક્સ એપ્લિકેશન્સમાં સરળ ટૂથ કોન્ટેક્ટ, ઓછો અવાજ, મજબૂત ટોર્ક ટ્રાન્સફર અને ભરોસાપાત્ર રિપ્લેસમેન્ટ કામ માટે એલોય સ્ટીલમાંથી બનાવેલ હેલિકલ પિનિયન.'],
      ['Heavy Duty Gearbox Service', 'ગિયરબોક્સ', 'એલોય સ્ટીલ', 'મોટા ગિયરબોક્સ રિપેર, ફિટિંગ, ઇન્સ્પેક્શન અને મેઇન્ટેનન્સ.', 'મોટા ઇન્ડસ્ટ્રિયલ ડ્રાઇવ્સ, લોડ-બેરિંગ મશીનો અને પ્રોડક્શન સાધનો માટે હેવી-ડ્યુટી ગિયરબોક્સ સર્વિસ.'],
      ['પ્રિસિઝન સ્પર ગિયર શાફ્ટ', 'શાફ્ટ', 'એલોય સ્ટીલ', 'ગિયરબોક્સ એસેમ્બલી અને કપલિંગ.', 'ડ્રોઇંગ, સેમ્પલ અથવા મશીનની જરૂરિયાત મુજબ બનાવેલ પ્રિસિઝન મશીનવાળી સ્પર ગિયર શાફ્ટ.'],
      ['ઇન્ડસ્ટ્રિયલ હેલિકલ ગિયરબોક્સ', 'ગિયરબોક્સ', 'એલોય સ્ટીલ', 'મેન્યુફેક્ચરિંગ લાઇન્સ અને હેવી ડ્રાઇવ્સ.', 'પ્રોડક્શન વાતાવરણમાં વિશ્વસનીય પાવર ટ્રાન્સફર માટે ગુણવત્તાયુક્ત ઇન્ડસ્ટ્રિયલ ગિયરબોક્સ.'],
      ['કસ્ટમ ઇન્ડસ્ટ્રિયલ ગિયર', 'ગિયર', 'એલોય સ્ટીલ', 'બ્રેકડાઉન, રિપ્લેસમેન્ટ, કસ્ટમ બિલ્ડ્સ.', 'સેમ્પલ, ડ્રોઇંગ અને ચોક્કસ પરિમાણો પરથી વિકસાવવામાં આવેલ ખાસ હેતુવાળું ઇન્ડસ્ટ્રિયલ ગિયર.'],
      ['NMRV વર્મ ગિયરબોક્સ', 'ગિયરબોક્સ', 'એલોય સ્ટીલ', 'કન્વેયર્સ, પેકેજિંગ મશીનો, ફૂડ પ્રોસેસિંગ સાધનો, ટેક્સટાઇલ મશીનો અને કમ્પેક્ટ ઓટોમેશન ડ્રાઇવ્સ.', 'જ્યાં જગ્યા મર્યાદિત હોય ત્યાં સરળ સ્પીડ રિડક્શન, ઉચ્च ટોર્ક આઉટપુટ, શાંત રનિંગ અને સરળ માઉન્ટિંગ માટે બનાવેલ કમ્પેક્ટ રાઇટ-એન્ગલ વર્મ ગિયરબોક્સ.'],
      ['શાફ્ટ માઉન્ટેડ સ્પીડ રીડ્યુસર', 'ગિયરબોક્સ', 'એલોય સ્ટીલ', 'કન્વેયર સિસ્ટમ્સ, સ્ટોન ક્રશર, મિક્સર્સ, મટીરીયલ હેન્ડલિંગ લાઇન્સ, માઇનિંગ ઇક્વિપમેન્ટ અને સિમેન્ટ પ્લાન્ટ મશીનરી.', 'શાફ્ટ માઉન્ટેડ સ્પીડ રીડ્યુસર (SMSR ગિયરબોક્સ) પાવર ટ્રાન્સમિશન માટે સીધા ડ્રાઇવ શાફ્ટ પર માઉન્ટ થાય છે.'],
      ['ઇનલાઇન હેલિકલ ગિયરબોક્સ', 'ગિયરબોક્સ', 'એલોય સ્ટીલ', 'કન્વેયર્સ, એજીટેટર, পંપ, કોમ્પ્રેસર, પેકેજિંગ લાઇન, સિરામિક મશીનરી અને સામાન્ય ઇન્ડસ્ટ્રિયલ ડ્રાઇવ્સ.', 'ઇનલાઇન હેલિકલ ગિયરબોક્સ સરળ પાવર ટ્રાન્સફર, ઓછો અવાજ અને ઉચ્ચ કાર્યક્ષમતા માટે એન્ગલ હેલિકલ ટૂથનો ઉપયોગ કરે છે.'],
      ['ફ્લેંજ માઉન્ટેડ ઇલેક્ટ્રિક મોટર', 'મોટર', 'એલોય સ્ટીલ', 'ગિયરબોક્સ ઇનપુટ ડ્રાઇવ્સ, પંપ, બ્લોઅર્સ, કન્વેયર્સ અને ફ્લેંજ-કપલ ઇન્ડસ્ટ્રિયલ મશીનરી.', 'ચોક્કસ શાફ્ટ અલાઇનમેન્ટ, કમ્પેક્ટ ઇન્સ્ટોલેશન અને સ્ટેબલ પાવર ડિલિવરી માટે સીધી ગિયરબોક્સ અથવા પંપ પર માઉન્ટ કરવા માટે બનેલી ફ્લેંજ માઉન્ટેડ ઇલેક્ટ્રિક મોટર.']
    ],
    services: [
      ['Wrench', 'ગિયરબોક્સ રિપેરીંગ', 'ક્ષતિગ્રસ્ત ગિયર્સ, ઘસાઈ ગયેલા ભાગો, અવાજ અને બ્રેકડાઉન નિષ્ફળતા માટે રિપેર સપોર્ટ.'],
      ['Settings', 'ગિયરબોક્સ ફિટિંગ', 'અલાઇનમેન્ટ, માઉન્ટિંગ અને ડ્રાઇવ કનેક્શન પર ધ્યાન આપીને ગિયરબોક્સ ફિટિંગ કામ.'],
      ['ShieldCheck', 'ગિયરબોક્સ મેઇન્ટેનન્સ', 'ગિયરબોક્સ આયુષ્ય અને ઉત્પાદન વિશ્વસनीયતા માટે પ્રિવેન્ટિવ મેઇન્ટેનન્સ સપોર્ટ.'],
      ['Gauge', 'ગિયરબોક્સ અલાઇનમેન્ટ', 'સરળ ગિયરબોક્સ કોન્ટેક્ટ, ઓછો ઘસારો અને સ્ટેબલ ઓપરેશન માટે અલાઇનમેન્ટ તપાસ.'],
      ['ShieldCheck', 'પ્રિસિઝન ગિયરબોક્સ સર્વિસ', 'સફાઈ, નિરીક્ષણ, ફિટિંગ, સીલિંગ અને પ્રીમિયમ ફિનિશિંગ સાથે સંપૂર્ણ ગિયરબોક્સ સર્વિસ સપોર્ટ.'],
      ['Gauge', 'પ્રીમિયમ ગિયરબોક્સ પરફોર્મન્સ ટ્યુનિંગ', 'સરળ પાવર ટ્રાન્સફર, સંતુલિત રનિંગ અને ભરોસાપાત્ર પ્રોડક્શન આઉટપુટ માટે પરફોર્મન્સ ટ્યુનિંગ.'],
      ['AlertTriangle', 'ઇમરજન્સી બ્રેકડાઉન સપોર્ટ', 'તાત્કાલિક ગિયરબોક્સ નિષ્ફળતા અને પ્રોડક્શન બંધ થવાના કિસ્સામાં ઝડપી પૂછપરછ સપોર્ટ.'],
      ['Cog', 'કસ્ટમ ગિયર ઉત્પાદન', 'સેમ્પલ, ડ્રોઇંગ, સાઇઝ, દાંતની સંખ્યા, બોર અને મટીરીયલ જરૂરિયાત મુજબ કસ્ટમ ગિયર.']
    ],
    why: [
      ['Gauge', 'પ્રિસિઝન એન્જિનિયરિંગ', 'ચોક્કસ પ્રોફાઇલ્સ, બોર ફિટમેન્ટ અને વ્યવહારુ વર્કશોપ નિરીક્ષણ.'],
      ['Users', 'અનુભવી ટીમ', 'રિપેર, ફિટિંગ, ઉત્પાદન અને તાત્કાલિક રિપ્લેસમેન્ટ માટે ઇન્ડસ્ટ્રિયલ કુશળતા.'],
      ['Timer', 'ઝડપી સર્વિસ', 'ફેક્ટરીઓ માટે પ્રતિભાવશીલ સપોર્ટ જ્યાં ડાઉનટાઇમ સીધો ઉત્પાદનને અસર કરે છે.'],
      ['BadgeCheck', 'ગુણવત્તાયુક્ત મટીરીયલ્સ', 'અમે ભરોસાપાત્ર ઇન્ડસ્ટ્રિયલ ગિયર કામ માટે એલોય સ્ટીલ અને બ્રાસ મટીરીયલના વિકલ્પો પ્રદાન કરીએ છીએ.'],
      ['Factory', 'ઇન્ડસ્ટ્રિયલ નિપુણતા', 'વાસ્તવિક ફેક્ટરી પરિસ્થિતિઓ, મશીનો, લોડ અને મેઇન્ટેનન્સ જરૂરિયાતો પર આધારિત કામ.'],
      ['PackageCheck', 'ભરોસેમંદ સપોર્ટ', 'પ્રોડક્ટ્સ, રિપેયરીંગ, ફિટિંગ અને સર્વિસ કામ માટે સ્પષ્ટ પૂછપરછ પ્રક્રિયા.']
    ],
    industries: ['ટેક્સટાઇલ મિલ્સ', 'સ્ટીલ પ્લાન્ટ્સ', 'પ્લાસ્ટિક એક્સ્ટ્રુઝન', 'પેકેજિંગ લાઇન્સ', 'ફૂડ પ્રોસેસિંગ', 'કેમિકલ પ્રોસેસિંગ', 'કન્વેયર સિસ્ટમ્સ', 'મેન્યુફેક્ચરિંગ પ્લાન્ટ્સ'],
    projects: [
      ['Cog', 'ગિયરબોક્સ પ્રોજેક્ટ', 'હેલિકલ ગિયરબોક્સ', 'સરળ ફેક્ટરી પ્રોડક્શન માટે ટીથ કોન્ટેક્ટ સેટિંગ, પાર્ટ રિપ્લેસમેન્ટ અને અલાઇનમેન્ટ સાથે હેલિકલ ગિયરબોક્સની સર્વિસ કરવામાં આવી.'],
      ['Wrench', 'ગિયરબોક્સ પ્રોજેક્ટ', 'હેલિકલ પિનિયન', 'કાયોગ્ય ગિયરબોક્સ મેચિંગ માટે સચોટ બોર, કીવે અને ટૂથ પ્રોફાઇલ સાથે સેમ્પલ સાઇઝ પરથી હેલિકલ પિનિયન બનાવવામાં આવ્યું.'],
      ['Hammer', 'ગિયર ઉત્પાદન', 'હેલિકલ પિનિયન', 'ગિયરબોક્સ એપ્લિકેશન્સ માટે ચોક્કસ ટીથ એન્ગલ અને સરળ કોન્ટેક્ટ સાથે હેલિકલ પિનિયન રિપ્લેસમેન્ટ બનાવવામાં આવ્યું.'],
      ['Layers3', 'ગિયરબોક્સ પ્રોજેક્ટ', 'વર્મ ગિયર', 'સરળ મૂવમેન્ટ, યોગ્ય કોન્ટેક્ટ અને વિશ્વસનીય લોડ ટ્રાન્સફર સાથે સ્પીડ રિડક્શન માટે વર્મ ગિયર સેટ તૈયાર કરવામાં આવ્યો.'],
      ['Factory', 'વર્કશોપ પ્રોજેક્ટ', 'ફેબ્રિકેશન વર્ક', 'ગિયરબોક્સ માઉન્ટિંગ અને મશીન ફિટિંગ માટે ફેબ્રિકેશન સપોર્ટ પૂર્ણ કરવામાં આવ્યો જેથી ડ્રાઇવ યુનિટ સ્ટેબલ રહે.'],
      ['Truck', 'સ્પેશિયલ ડેવલપમેન્ટ', 'સ્પેશિયલ પાર્ટ ડેવલપિંગ', 'જ્યારે તાત્કાલિક ફેક્ટરી ઉપયોગ માટે તૈયાર સ્ટોક ઉપલબ્ધ ન હતો ત્યારે સેમ્પલ અને માપન પરથી સ્પેશિયલ મશીન પાર્ટ બનાવવામાં આવ્યો.']
    ],
    footer: {
      quickLinks: 'ઝડપી લિંક્સ',
      contactInfo: 'સંપર્ક માહિતી',
      developedBy: 'ડેવલપર',
      privacyPolicy: 'ગુપ્તતા નીતિ',
      termsAndConditions: 'નિયમો અને શરતો',
      trustItems: [
        ['ગુણવત્તા સુનિશ્ચિત', 'લાંબા સમય સુધી ટકી રહે તેવી ગુણવત્તાયુક્ત પ્રોડક્ટ્સ.'],
        ['પ્રિસિઝન એન્જિનિયરિંગ', 'ઉચ્ચ ચોકસાઈ માટે અદ્યતન ટેકનોલોજી.'],
        ['નિષ્ણાત સપોર્ટ', 'રિપેર અને ફિટિંગ માટે કુશળ ટીમનો સપોર્ટ.'],
        ['સમયસર ડિલિવરી', 'દરેક વખતે સમયસર ડિલિવરીનો ભરોસો.']
      ]
    },
    contact: {
      eyebrow: 'સંપર્ક કરો',
      title: 'તમારા ગિયર અથવા ગિયરબોક્સની જરૂરિયાત મોકલો.',
      inquiryType: 'વર્કશોપ પૂછપરછ',
      inquiryTitle: 'જરૂરિયાતની વિગતો શેર કરો',
      inquiryText: 'સંપર્ક નંબર, મશીનની સમસ્યા, સાઇઝ અથવા સેમ્પલની વિગતો ઉમેરો.',
      whatsappPhoto: 'વોટ્સએપ ફોટો',
      requirementTitle: 'કામની જરૂરિયાત',
      selectOne: 'એક પસંદ કરો',
      contactDetails: 'સંપર્ક વિગતો',
      namePlaceholder: 'તમારું નામ',
      phonePlaceholder: 'મોબાઇલ નંબર',
      companyPlaceholder: 'કંપની / વર્કશોપનું નામ',
      locationPlaceholder: 'શહેર / ઔદ્યોગિક વિસ્તાર',
      machineDetails: 'મશીનની વિગતો',
      requirementPlaceholder: 'ગિયર, ગિયરબોક્સ, શાફ્ટ, હેવી ગિયરબોક્સ સર્વિસ...',
      messagePlaceholder: 'મશીનનો પ્રકાર, ગિયરના દાંત, બોર સાઇઝ, OD, સર્વિસ જરૂરિયાત, જથ્થો, તાકીદ અથવા સેમ્પલ/ડ્રોઇંગની વિગતો.',
      photoNote: 'ફોટા મોકલવાથી સાઇઝ અને કોટેશન ઝડપથી સમજવામાં મદદ મળે છે.',
      sendPhoto: 'ફોટો મોકલો',
      locationEyebrow: 'વર્કશોપનું સ્થાન',
      locationTitle: 'રાજકોટ વર્કશોપની મુલાકાત લો.',
      openMaps: 'ગૂગલ મેપ ખોલો',
      callBeforeVisit: 'આવતા પહેલા કોલ કરો',
      requirementTypes: {
        newGear: 'નવું ગિયર',
        gearboxRepair: 'ગિયરબોક્સ રિપેર',
        fitting: 'ફિટિંગ',
        maintenance: 'મેઇન્ટેનન્સ',
        emergency: 'ઇમરજન્સી'
      },
      processSteps: [
        ['01', 'જરૂરિયાત મોકલો'],
        ['02', 'ફોટો / સાઇઝ શેર કરો'],
        ['03', 'કોલબેક મેળવો']
      ],
      trustSignals: [
        'સર્વિસ પછી ડાયરેક્ટ વર્કશોપ સપોર્ટ',
        'ગિયરબોક્સ રીપેર + ફિટિંગ',
        'કસ્ટમ ગિયર ઉત્પાદન'
      ]
    }
  },
  hi: {
    nav: ['होम', 'प्रोडक्ट्स', 'सर्विस', 'प्रोजेक्ट्स', 'संपर्क'],
    filters: ['सभी', 'गियर', 'गियरबॉक्स', 'शाफ्ट', 'मोटर'],
    productsHeading: 'प्रोडक्ट्स',
    mapEyebrow: 'गूगल मैप',
    company: {
      ...rawContent.company,
      heroLine: 'इंडस्ट्रियल गियर्स के निर्माता और गियरबॉक्स रिपेयरिंग सर्विसेज।',
      description: 'उमैयाजी गियर चक्कर राजकोट का एक इंडस्ट्रियल गियर निर्माता और गियरबॉक्स सर्विस वर्कशॉप है जो वर्म गियर, हेलिकल गियर, पिनियन, गियर शाफ्ट, गियरबॉक्स रिपेयरिंग, फिटिंग, मेंटेनेंस और कस्टमाइज्ड गियर काम के लिए सेवाएं प्रदान करता है।'
    },
    common: {
      getQuote: 'डाउनलोड ब्रोशर',
      bookService: 'सर्विस बुक करें',
      sendGearPhoto: 'गियर फोटो भेजें',
      callNow: 'अभी कॉल करें',
      whatsappInquiry: 'व्हाट्सएप पूछताछ',
      inquireNow: 'पूछताछ करें',
      material: 'मटीरियल',
      application: 'उपयोग',
      submitInquiry: 'पूछताछ सबमिट करें',
      serviceInspection: 'सर्विस निरीक्षण बुक करें',
      responseNote: 'तेजी से मार्गदर्शन के लिए फोटो या मशीन का विवरण साझा करें।'
    },
    header: {
      sales: 'सेल्स',
      support: 'सपोर्ट',
      tagline: 'पूरे सौराष्ट्र में गियरबॉक्स सर्विस प्रदान करने वाली विश्वसनीय फर्म',
      subtitle1: 'इंडस्ट्रियल गियर निर्माता',
      subtitle2: 'गियरबॉक्स रिपेयरिंग और फिटिंग'
    },
    home: {
      heroKicker: 'राजकोट गियर निर्माता',
      loadingGearbox: 'गियरबॉक्स लोड हो रहा है...',
      stats: ['कस्टम गियर निर्माण', 'रिपेयर और फिटिंग सपोर्ट', 'राजकोट इंडस्ट्रियल वर्कशॉप'],
      excellenceEyebrow: 'इंडस्ट्रियल एक्सीलेंस',
      excellenceTitle: 'फैक्ट्रियों के लिए प्रिसिजन-फर्स्ट मैन्युफैक्चरिंग पार्टनर।',
      excellenceText: 'गियर निर्माण, गियरबॉक्स सर्विस और गियरबॉक्स रिपेयरिंग के लिए इंडस्ट्रियल engineering सपोर्ट।',
      excellencePara: 'UMIYAJI GEAR CHAKKAR गियर निर्माण, गियरबॉक्स सर्विस, गियरबॉक्स रिपेयरिंग, फिटिंग, अलाइनमेंट, रखरखाव और तत्काल ब्रेकडाउन सहायता प्रदान करता है। हमारा काम कार्यशाला स्तर पर उचित मटीरियल और विश्वसनीय सेवा पर केंद्रित है।',
      excellenceBlocks: ['गियर निर्माण', 'गियरबॉक्स रिपेयरिंग', 'इंजीनियरिंग सर्विसेज'],
      productEyebrow: 'Product Showcase',
      productTitle: 'फैक्ट्री उपयोग के लिए बने इंडस्ट्रियल गियर और ट्रांसमिशन पार्ट्स।',
      serviceEyebrow: 'गियरबॉक्स सर्विसेज',
      serviceTitle: 'महत्वपूर्ण उपकरणों के लिए मरम्मत, फिटिंग और रखरखाव सहायता।',
      whyEyebrow: 'हमें क्यों चुनें',
      whyTitle: 'Factory-grade trust and execution.',
      industryEyebrow: 'Industries Served',
      industryTitle: 'कई सेक्टर्स की उत्पादन टीमों को सपोर्ट।',
      projectEyebrow: 'प्रोजेक्ट गैलरी',
      projectTitle: 'हाल का निर्माण, रिपेयर और फिटिंग काम।',
      ctaEyebrow: 'त्वरित पूछताछ',
      ctaTitle: 'गियरबॉक्स सपोर्ट चाहिए?',
      ctaText: 'फोटो भेजें, समस्या बताएं या कस्टम गियर निर्माण के लिए कोट मांगें।'
    },
    pages: {
      products: ['प्रोडक्ट्स', 'इंडस्ट्रियल गियर कैटलॉग', 'विनिर्माण, मरम्मत प्रतिस्थापन, गियरबॉक्स काम और कस्टम मशीनरी अनुप्रयोगों के लिए प्रिसिजन गियर उत्पाद।', 'मांग वाले फैक्ट्री मशीनों के लिए गियर और ट्रांसमिशन पार्ट्स।'],
      services: ['सर्विस', 'गियरबॉक्स रिपेयर और इंडस्ट्रियल सर्विसेज', 'गियरबॉक्स रिपेयर, फिटिंग, रखरखाव, अलाइनमेंट और सुचारू ड्राइव प्रदर्शन के लिए प्रीमियम सर्विस सपोर्ट।', 'उत्पादन निरंतरता के लिए सेवा सहायता।'],
      projects: ['प्रोजेक्ट्स', 'इंडस्ट्रियल प्रोजेक्ट शोकेस', 'व्यावहारिक फैक्ट्री पोर्टफोलियो के लिए निर्माण, मरम्मत, स्थापना, काम से पहले/बाद और वर्कशॉप प्रक्रिया की तस्वीरें।', 'इंडस्ट्रियल काम और वर्कशॉप क्षमता।'],
      contact: ['संपर्क', 'उमैयाजी गियर चक्कर से संपर्क करें', 'गियर निर्माण, गियरबॉक्स मरम्मत, फिटिंग, रखरखाव और औद्योगिक इंजीनियरिंग आवश्यकताओं को भेजें।', 'Company Details']
    },
    form: {
      name: 'नाम',
      customerName: 'ग्राहक का नाम',
      companyName: 'कंपनी का नाम',
      phone: 'फोन',
      phoneNumber: 'फोन नंबर',
      email: 'ईमेल',
      location: 'स्थान',
      gearboxType: 'गियरबॉक्स का प्रकार',
      requirement: 'आवश्यकता',
      message: 'संदेश',
      problemDescription: 'समस्या का विवरण',
      urgency: 'उत्सुकता',
      normal: 'सामान्य',
      urgent: 'तुरंत',
      emergency: 'आपातकालीन',
      sending: 'पूछताछ भेज रहे हैं...',
      sent: 'पूछताछ सफलतापूर्वक सबमिट की गई।',
      serviceSending: 'सर्विस निरीक्षण सबमिट कर रहे हैं...',
      serviceSent: 'सर्विस निरीक्षण अनुरोध सफलतापूर्वक सबमिट किया गया।',
      error: 'अभी सबमिट करने में असमर्थ। कृपया कॉल या व्हाट्सएप करें।'
    },
    products: [
      ['वर्म गियर सेट', 'गियर', 'पीतल', 'गियरबॉक्स, कन्वेयर, लिफ्टिंग सिस्टम।', 'कम्पैक्ट पावर傳动 और सुचारू गति कमी के लिए सटीक वर्म गियर सेट।'],
      ['एक्सट्रूडर हेलिकल गियरबॉक्स', 'गियरबॉक्स', 'मिश्र धातु इस्पात (Alloy Steel)', 'प्लास्टिक एक्सट्रूज़न, प्रोसेस मशीनरी, हैवी-ड्यूटी ड्राइव।', 'स्थिर टॉर्क ट्रांसफर और निरंतर औद्योगिक संचालन के लिए निर्मित भारी-ड्यूटी हेलिकल गियरबॉक्स।'],
      ['हेलिकल पिनियन', 'गियर', 'मिश्र धातु इस्पात (Alloy Steel)', 'मशीन टूल्स, रोलर्स, पंप।', 'औद्योगिक गियरबॉक्स अनुप्रयोगों में सुचारू गियर संपर्क, कम शोर, मजबूत टॉर्क ट्रांसफर और विश्वसनीय रिप्लेसमेंट कार्य के लिए मिश्र धातु इस्पात से निर्मित हेलिकल पिनियन।'],
      ['भारी गियरबॉक्स सेवा', 'गियरबॉक्स', 'मिश्र धातु इस्पात (Alloy Steel)', 'बड़े गियरबॉक्स की मरम्मत, फिटिंग, निरीक्षण और रखरखाव।', 'बड़े औद्योगिक ड्राइव, लोड-असर मशीनों और उत्पादन उपकरणों के लिए भारी-ड्यूटी गियरबॉक्स सेवा।'],
      ['प्रिसिजन स्पर गियर शाफ्ट', 'शाफ्ट', 'मिश्र धातु इस्पात (Alloy Steel)', 'गियरबॉक्स असेंबली और कपलिंग।', 'ड्राइंग, नमूने या मशीन की आवश्यकता के अनुसार निर्मित सटीक रूप से मशीनीकृत स्पर गियर शाफ्ट।'],
      ['इंडस्ट्रियल हेलिकल गियरबॉक्स', 'गियरबॉक्स', 'मिश्र धातु इस्पात (Alloy Steel)', 'विनिर्माण लाइनें और भारी ड्राइव।', 'उत्पादन वातावरण में विश्वसनीय बिजली हस्तांतरण के लिए गुणवत्तापूर्ण औद्योगिक गियरबॉक्स।'],
      ['कस्टम इंडस्ट्रियल गियर', 'गियर', 'मिश्र धातु इस्पात (Alloy Steel)', 'ब्रेकडाउन, रिप्लेसमेंट, कस्टम निर्माण।', 'नमूने, ड्राइंग और सटीक आयामों से विकसित विशेष प्रयोजन औद्योगिक गियर।'],
      ['NMRV वर्म गियरबॉक्स', 'गियरबॉक्स', 'मिश्र धातु इस्पात (Alloy Steel)', 'कन्वेयर, पैकेजिंग मशीनें, खाद्य प्रसंस्करण उपकरण, कपड़ा मशीनें और कॉम्पैक्ट स्वचालन ड्राइव।', 'सीमित स्थान में सुचारू गति में कमी, उच्च टॉर्क आउटपुट, शांत संचालन और आसान माउंटिंग के लिए डिज़ाइन किया गया कॉम्पैक्ट राइट-एंगल वर्म गियरबॉक्स।'],
      ['शाफ्ट माउंटेड स्पीड रिड्यूसर', 'गियरबॉक्स', 'मिश्र धातु इस्पात (Alloy Steel)', 'कन्वेयर सिस्टम, स्टोन क्रशर, मिक्सर, सामग्री हैंडलिंग लाइन, खनन उपकरण और सीमेंट प्लांट मशीनरी।', 'शाफ्ट माउंटेड स्पीड रिड्यूसर (SMSR गियरबॉक्स) बिजली संचरण के लिए सीधे संचालित शाफ्ट पर माउंट होता है।'],
      ['इनलाइन हेलिकल गियरबॉक्स', 'गियरबॉक्स', 'मिश्र धातु इस्पात (Alloy Steel)', 'कन्वेयर, आंदोलनकारी, पंप, कंप्रेसर, पैकेजिंग लाइन, सिरेमिक मशीनरी और सामान्य औद्योगिक ड्राइव।', 'इनलाइन हेलिकल गियरबॉक्स सुचारू बिजली हस्तांतरण, कम शोर और उच्च दक्षता के लिए कोणीय हेलिकल दांतों का उपयोग करता है।'],
      ['निकला हुआ किनारा माउंटेड इलेक्ट्रिक मोटर', 'मोटर', 'मिश्र धातु इस्पात (Alloy Steel)', 'गियरबॉक्स इनपुट ड्राइव, पंप, ब्लोअर, कन्वेयर और निकला हुआ किनारा-युग्मित औद्योगिक मशीनरी।', 'सटीक शाफ्ट संरेखण, कॉम्पैक्ट स्थापना और स्थिर बिजली वितरण के लिए सीधे गियरबॉक्स या पंप पर माउंट करने के लिए निर्मित फ्लैंज माउंटेड इलेक्ट्रिक मोटर।']
    ],
    services: [
      ['Wrench', 'गियरबॉक्स मरम्मत', 'क्षतिग्रस्त गियर, घिसे हुए हिस्से, शोर और ब्रेकडाउन विफलताओं के लिए मरम्मत सहायता।'],
      ['Settings', 'गियरबॉक्स फिटिंग', 'संरेखण, माउंटिंग और ड्राइव कनेक्शन पर ध्यान देते हुए गियरबॉक्स फिटिंग कार्य।'],
      ['ShieldCheck', 'गियरबॉक्स रखरखाव', 'गियरबॉक्स जीवन और उत्पादन विश्वसनीयता के लिए निवारक रखरखाव सहायता।'],
      ['Gauge', 'गियरबॉक्स संरेखण', 'सुचारू गियरबॉक्स संपर्क, कम घिसाव और स्थिर संचालन के लिए संरेखण जांच।'],
      ['ShieldCheck', 'प्रिसिजन गियरबॉक्स सेवा', 'सफाई, निरीक्षण, फिटिंग, सीलिंग और प्रीमियम फिनिशिंग के साथ पूर्ण गियरबॉक्स सेवा सहायता।'],
      ['Gauge', 'प्रीमियम गियरबॉक्स प्रदर्शन ट्यूनिंग', 'सुचारू बिजली हस्तांतरण, संतुलित संचालन और विश्वसनीय उत्पादन उत्पादन के लिए प्रदर्शन ट्यूनिंग।'],
      ['AlertTriangle', 'आपातकालीन ब्रेकडाउन सहायता', 'तत्काल गियरबॉक्स विफलता और उत्पादन रुकने के मामलों में त्वरित पूछताछ सहायता।'],
      ['Cog', 'कस्टम गियर निर्माण', 'नमूने, ड्राइंग, आकार, दांतों की संख्या, बोर और सामग्री की आवश्यकता के अनुसार कस्टम गियर।']
    ],
    why: [
      ['Gauge', 'प्रिसिजन इंजीनियरिंग', 'सटीक प्रोफाइल, बोर फिटमेंट और व्यावहारिक वर्कशॉप निरीक्षण।'],
      ['Users', 'अनुभवी टीम', 'मरम्मत, फिटिंग, निर्माण और तत्काल प्रतिस्थापन के लिए औद्योगिक विशेषज्ञता।'],
      ['Timer', 'तेज सर्विस', 'फैक्टरियों के लिए त्वरित प्रतिक्रिया सहायता जहां डाउनटाइम सीधे उत्पादन को प्रभावित करता है।'],
      ['BadgeCheck', 'गुणवत्ता सामग्री', 'हम विश्वसनीय औद्योगिक गियर कार्य के लिए मिश्र धातु इस्पात और पीतल सामग्री विकल्प प्रदान करते हैं।'],
      ['Factory', 'औद्योगिक विशेषज्ञता', 'वास्तविक फैक्ट्री स्थितियों, मशीनों, लोड और रखरखाव आवश्यकताओं पर आधारित काम।'],
      ['PackageCheck', 'भरोसेमंद सहायता', 'उत्पादों, मरम्मत, फिटिंग और सेवा कार्य के लिए स्पष्ट पूछताछ प्रवाह।']
    ],
    industries: ['टेक्सटाइल मिल्स', 'स्टील प्लांट्स', 'प्लास्टिक एक्सट्रूज़न', 'पैकेजिंग लाइन्स', 'खाद्य प्रसंस्करण', 'रासायनिक प्रसंस्करण', 'कन्वेयर सिस्टम', 'विनिर्माण संयंत्र'],
    projects: [
      ['Cog', 'गियरबॉक्स प्रोजेक्ट', 'हेलिकल गियरबॉक्स', 'सुचारू फैक्ट्री उत्पादन के लिए दांतों के संपर्क की सेटिंग, पुर्जों के प्रतिस्थापन और अलाइनमेंट के साथ हेलिकल गियरबॉक्स की सर्विस की गई।'],
      ['Wrench', 'गियरबॉक्स प्रोजेक्ट', 'हेलिकल पिनियन', 'उचित गियरबॉक्स मिलान के लिए सटीक बोर, कीवे और टूथ प्रोफाइल के साथ नमूने के आकार से हेलिकल पिनियन विकसित किया गया।'],
      ['Hammer', 'गियर निर्माण', 'हेलिकल पिनियन', 'गियरबॉक्स अनुप्रयोगों के लिए सटीक दांतों के कोण और सुचारू संपर्क के साथ हेलिकल पिनियन रिप्लेसमेंट बनाया गया।'],
      ['Layers3', 'गियरबॉक्स प्रोजेक्ट', 'वर्म गियर', 'सुचारू गति, उचित संपर्क और विश्वसनीय लोड ट्रांसफर के साथ गति कम करने के लिए वर्म गियर सेट तैयार किया गया।'],
      ['Factory', 'वर्कशॉप प्रोजेक्ट', 'फैब्रिकेशन वर्क', 'गियरबॉक्स माउंटिंग और मशीन फिटिंग के लिए फैब्रिकेशन सपोर्ट पूरा किया गया ताकि ड्राइव यूनिट स्थिर रहे।'],
      ['Truck', 'विशेष विकास', 'विशेष पार्ट विकसित करना', 'जब तत्काल फैक्ट्री उपयोग के लिए तैयार स्टॉक उपलब्ध नहीं था, तब नमूने और माप से विशेष मशीन पार्ट बनाया गया।']
    ],
    footer: {
      quickLinks: 'क्विक लिंक्स',
      contactInfo: 'संपर्क जानकारी',
      developedBy: 'डेवलपर',
      privacyPolicy: 'गोपनीयता नीति',
      termsAndConditions: 'नियम और शर्तें',
      trustItems: [
        ['गुणवत्ता सुनिश्चित', 'लंबे समय तक चलने वाले उच्च गुणवत्ता वाले उत्पाद।'],
        ['प्रिसिजन इंजीनियरिंग', 'सटीक माप और उन्नत तकनीक से निर्मित।'],
        ['विशेषज्ञ सहायता', 'मरम्मत और फिटिंग के लिए अनुभवी टीम की सहायता।'],
        ['समय पर डिलीवरी', 'हर बार समय पर डिलीवरी का भरोसा।']
      ]
    },
    contact: {
      eyebrow: 'संपर्क करें',
      title: 'गियर या गियरबॉक्स की जरूरत भेजें।',
      inquiryType: 'वर्कशॉप पूछताछ',
      inquiryTitle: 'जरूरत का विवरण साझा करें',
      inquiryText: 'मोबाइल नंबर, मशीन की समस्या, साइज या सैंपल का विवरण लिखें।',
      whatsappPhoto: 'व्हाट्सऐप फोटो',
      requirementTitle: 'काम की जरूरत',
      selectOne: 'एक चुनें',
      contactDetails: 'संपर्क विवरण',
      namePlaceholder: 'आपका नाम',
      phonePlaceholder: 'मोबाइल नंबर',
      companyPlaceholder: 'कंपनी / वर्कशॉप का नाम',
      locationPlaceholder: 'शहर / औद्योगिक क्षेत्र',
      machineDetails: 'मशीन विवरण',
      requirementPlaceholder: 'गियर, गियरबॉक्स, शाफ्ट, गियरबॉक्स सर्विस...',
      messagePlaceholder: 'मशीन का प्रकार, दांतों की संख्या, बोर का आकार, सैंपल या ड्राइंग का विवरण लिखें।',
      photoNote: 'फोटो भेजने से आकार और कोटेशन जल्दी समझा जा सकेगा।',
      sendPhoto: 'फोटो भेजें',
      locationEyebrow: 'वर्कशॉप स्थान',
      locationTitle: 'राजकोट वर्कशॉप पर आएं।',
      openMaps: 'गूगल मैप खोलें',
      callBeforeVisit: 'आने से पहले कॉल करें',
      requirementTypes: {
        newGear: 'नया गियर',
        gearboxRepair: 'गियरबॉक्स रिपेयर',
        fitting: 'फिटिंग',
        maintenance: 'रखरखाव',
        emergency: 'आपातकालीन'
      },
      processSteps: [
        ['01', 'विवरण भेजें'],
        ['02', 'फोटो / साइज दें'],
        ['03', 'कॉल बैक पाएं']
      ],
      trustSignals: [
        'सर्विस के बाद सीधा वर्कशॉप सहायता',
        'गियरबॉक्स रिपेयर + फिटिंग',
        'कस्टम गियर निर्माण'
      ]
    }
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
