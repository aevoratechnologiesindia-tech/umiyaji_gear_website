import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import SectionHeader from '../components/SectionHeader.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

const API_BASE = import.meta.env.VITE_API_BASE || '';
const isoCertificateHref = '/pdf/ISO%209001_UMIYAJI%20GEAR%20CHAKKAR.pdf';
const isoCertificateImage = '/images/certificates/iso-9001-umiyaji-gear-chakkar.png';
const empty = { name: '', company: '', phone: '', location: '', gearboxType: '', message: '', urgency: 'normal' };
const serviceImages = [
  '/images/services/gearbox-repairing-premium.webp',
  '/images/services/gearbox-fitting-premium.webp',
  '/images/services/gearbox-maintenance-premium.webp',
  '/images/services/gear-alignment-premium.webp',
  '/images/services/precision-gearbox-overhaul.webp',
  '/images/services/smooth-drive-performance.webp',
  '/images/services/priority-gearbox-support.webp',
  '/images/services/custom-gear-manufacturing-premium.webp'
];

const pageCopy = {
  en: {
    next: 'Next',
    back: 'Back',
    sendPhoto: 'Send Photo on WhatsApp',
    serviceSupport: 'Service Support',
    faqTitle: 'Gearbox Service FAQs',
    faqText: 'Practical answers for repair, fitting, custom gear manufacturing and quotation.',
    steps: ['Send clear photos', 'Share size or sample', 'Confirm repair path'],
    helpEyebrow: 'Need help now?',
    helpTitle: 'Still have a gearbox issue?',
    callNow: 'Call Now',
    photoMessage: 'Hello Umiyaji Gear Chakkar, I want to send a gear or gearbox photo for service inspection.',
    faqs: [
      ['Repair', 'When is gearbox service recommended?', 'Regular gearbox service is recommended for smooth production, steady output, better life, and dependable machine performance. Photos or video on WhatsApp help with faster guidance.'],
      ['Repair', 'Which gearbox repair work is available?', 'Industrial gearbox repairing, gear replacement, bearing inspection, premium fitting, alignment, and complete gearbox service are available for factory machines.'],
      ['Quotation', 'What is required for a fast quotation?', 'Clear gearbox photos from 3 sides, damaged part close-up, machine name, gearbox type, shaft or bore size, location, and urgency are required.'],
      ['Service Terms', 'Is workshop visit service available?', 'Workshop visit service is not available. Gearbox or damaged parts must be sent to Umiyaji Gear Chakkar workshop for checking, repair, and quotation.'],
      ['Manufacturing', 'Which gears and gearbox work are available?', 'Worm gear sets, helical gears, helical pinions, spiral bevel gear sets, gear shafts, custom industrial gears, and heavy-duty gearbox service are available.'],
      ['Manufacturing', 'Can custom gears be made from sample?', 'Custom gears can be made from sample, drawing, teeth count, bore size, OD, width, keyway, material requirement, and machine application.']
    ]
  },
  gu: {
    next: '\u0a86\u0a97\u0ab3',
    back: '\u0aaa\u0abe\u0a9b\u0ab3',
    sendPhoto: '\u0ab5\u0acb\u0a9f\u0acd\u0ab8\u0a8f\u0aaa \u0aaa\u0ab0 \u0aab\u0acb\u0a9f\u0acb \u0aae\u0acb\u0a95\u0ab2\u0acb',
    serviceSupport: '\u0ab8\u0ab0\u0acd\u0ab5\u0abf\u0ab8 \u0ab8\u0aaa\u0acb\u0ab0\u0acd\u0a9f',
    faqTitle: '\u0a97\u0abf\u0aaf\u0ab0\u0aac\u0acb\u0a95\u0acd\u0ab8 \u0ab8\u0ab0\u0acd\u0ab5\u0abf\u0ab8 FAQ',
    faqText: '\u0ab0\u0ac0\u0aaa\u0ac7\u0ab0, \u0aab\u0abf\u0a9f\u0abf\u0a82\u0a97, \u0a95\u0ab8\u0acd\u0a9f\u0aae \u0a97\u0abf\u0aaf\u0ab0 \u0a85\u0aa8\u0ac7 \u0a95\u0acd\u0ab5\u0acb\u0a9f\u0ac7\u0ab6\u0aa8 \u0aae\u0abe\u0a9f\u0ac7 \u0ab8\u0ab0\u0ab3 \u0a9c\u0ab5\u0abe\u0aac.',
    steps: ['\u0ab8\u0acd\u0aaa\u0ab7\u0acd\u0a9f \u0aab\u0acb\u0a9f\u0abe \u0aae\u0acb\u0a95\u0ab2\u0acb', '\u0ab8\u0abe\u0a87\u0a9d \u0a85\u0aa5\u0ab5\u0abe \u0ab8\u0ac7\u0aae\u0acd\u0aaa\u0ab2 \u0a86\u0aaa\u0acb', '\u0ab0\u0ac0\u0aaa\u0ac7\u0ab0 \u0aaa\u0aa5 \u0a95\u0aa8\u0acd\u0aab\u0ab0\u0acd\u0aae \u0a95\u0ab0\u0acb'],
    helpEyebrow: '\u0ab9\u0aae\u0aa3\u0abe\u0a82 \u0aae\u0aa6\u0aa6 \u0a9c\u0acb\u0a88\u0a8f?',
    helpTitle: '\u0a97\u0abf\u0aaf\u0ab0\u0aac\u0acb\u0a95\u0acd\u0ab8 \u0a87\u0ab6\u0acd\u0aaf\u0ac1 \u0a9b\u0ac7?',
    callNow: '\u0ab9\u0aae\u0aa3\u0abe\u0a82 \u0a95\u0ac9\u0ab2 \u0a95\u0ab0\u0acb',
    photoMessage: '\u0aa8\u0aae\u0ab8\u0acd\u0aa4\u0ac7 \u0a89\u0aae\u0abf\u0aaf\u0abe\u0a9c\u0ac0 \u0a97\u0abf\u0aaf\u0ab0 \u0a9a\u0a95\u0acd\u0a95\u0ab0, \u0ab9\u0ac1\u0a82 \u0ab8\u0ab0\u0acd\u0ab5\u0abf\u0ab8 \u0a87\u0aa8\u0acd\u0ab8\u0acd\u0aaa\u0ac7\u0a95\u0acd\u0ab6\u0aa8 \u0aae\u0abe\u0a9f\u0ac7 \u0a97\u0abf\u0aaf\u0ab0 \u0a85\u0aa5\u0ab5\u0abe \u0a97\u0abf\u0aaf\u0ab0\u0aac\u0acb\u0a95\u0acd\u0ab8\u0aa8\u0acb \u0aab\u0acb\u0a9f\u0acb \u0aae\u0acb\u0a95\u0ab2\u0ab5\u0abe \u0aae\u0abe\u0a82\u0a97\u0ac1\u0a82 \u0a9b\u0ac1\u0a82.',
    faqs: [
      ['\u0ab0\u0ac0\u0aaa\u0ac7\u0ab0', '\u0a97\u0abf\u0aaf\u0ab0\u0aac\u0acb\u0a95\u0acd\u0ab8 \u0ab8\u0ab0\u0acd\u0ab5\u0abf\u0ab8 \u0a95\u0acd\u0aaf\u0abe\u0ab0\u0ac7 \u0a9c\u0ab0\u0ac2\u0ab0\u0ac0 \u0a9b\u0ac7?', '\u0ab8\u0acd\u0aae\u0ac2\u0aa5 \u0aaa\u0acd\u0ab0\u0acb\u0aa1\u0a95\u0acd\u0ab6\u0aa8, \u0ab8\u0acd\u0aa5\u0abf\u0ab0 \u0a86\u0a89\u0a9f\u0aaa\u0ac1\u0a9f, \u0ab5\u0aa7\u0abe\u0ab0\u0ac7 \u0ab2\u0abe\u0a87\u0aab \u0a85\u0aa8\u0ac7 \u0aa1\u0abf\u0aaa\u0ac7\u0aa8\u0acd\u0aa1\u0ac7\u0aac\u0ab2 \u0aae\u0ab6\u0ac0\u0aa8 \u0aaa\u0ab0\u0aab\u0acb\u0ab0\u0acd\u0aae\u0aa8\u0acd\u0ab8 \u0aae\u0abe\u0a9f\u0ac7 \u0aa8\u0abf\u0aaf\u0aae\u0abf\u0aa4 \u0ab8\u0ab0\u0acd\u0ab5\u0abf\u0ab8 \u0aad\u0ab2\u0abe\u0aae\u0aa3 \u0a95\u0ab0\u0ab5\u0abe\u0aae\u0abe\u0a82 \u0a86\u0ab5\u0ac7 \u0a9b\u0ac7.'],
      ['\u0ab0\u0ac0\u0aaa\u0ac7\u0ab0', '\u0a95\u0aaf\u0ac1\u0a82 \u0a97\u0abf\u0aaf\u0ab0\u0aac\u0acb\u0a95\u0acd\u0ab8 \u0ab0\u0ac0\u0aaa\u0ac7\u0ab0 \u0a95\u0abe\u0aae \u0a89\u0aaa\u0ab2\u0aac\u0acd\u0aa7 \u0a9b\u0ac7?', '\u0a87\u0aa8\u0acd\u0aa1\u0ab8\u0acd\u0a9f\u0acd\u0ab0\u0abf\u0aaf\u0ab2 \u0a97\u0abf\u0aaf\u0ab0\u0aac\u0acb\u0a95\u0acd\u0ab8 \u0ab0\u0ac0\u0aaa\u0ac7\u0ab0, \u0a97\u0abf\u0aaf\u0ab0 \u0ab0\u0abf\u0aaa\u0acd\u0ab2\u0ac7\u0ab8\u0aae\u0ac7\u0aa8\u0acd\u0a9f, \u0aac\u0ac7\u0ab0\u0abf\u0a82\u0a97 \u0a9a\u0ac7\u0a95, \u0aab\u0abf\u0a9f\u0abf\u0a82\u0a97, \u0a85\u0ab2\u0abe\u0a87\u0aa8\u0aae\u0ac7\u0aa8\u0acd\u0a9f \u0a85\u0aa8\u0ac7 \u0a93\u0ab5\u0ab0\u0ab9\u0acb\u0ab2 \u0a95\u0abe\u0aae \u0a89\u0aaa\u0ab2\u0aac\u0acd\u0aa7 \u0a9b\u0ac7.'],
      ['\u0a95\u0acd\u0ab5\u0acb\u0a9f\u0ac7\u0ab6\u0aa8', '\u0a9d\u0aa1\u0aaa\u0ac0 \u0a95\u0acd\u0ab5\u0acb\u0a9f\u0ac7\u0ab6\u0aa8 \u0aae\u0abe\u0a9f\u0ac7 \u0ab6\u0ac1\u0a82 \u0a9c\u0ab0\u0ac2\u0ab0\u0ac0 \u0a9b\u0ac7?', '\u0aa4\u0acd\u0ab0\u0aa3 \u0ab8\u0abe\u0a87\u0aa1\u0aa5\u0ac0 \u0ab8\u0acd\u0aaa\u0ab7\u0acd\u0a9f \u0aab\u0acb\u0a9f\u0abe, \u0aa1\u0ac7\u0aae\u0ac7\u0a9c \u0aaa\u0abe\u0ab0\u0acd\u0a9f \u0a95\u0acd\u0ab2\u0acb\u0a9d-\u0a85\u0aaa, \u0aae\u0ab6\u0ac0\u0aa8 \u0aa8\u0abe\u0aae, \u0a97\u0abf\u0aaf\u0ab0\u0aac\u0acb\u0a95\u0acd\u0ab8 \u0a9f\u0abe\u0a87\u0aaa, \u0ab8\u0abe\u0a87\u0a9d, \u0ab2\u0acb\u0a95\u0ac7\u0ab6\u0aa8 \u0a85\u0aa8\u0ac7 \u0a85\u0ab0\u0acd\u0a9c\u0aa8\u0acd\u0ab8\u0ac0 \u0a9c\u0ab0\u0ac2\u0ab0\u0ac0 \u0a9b\u0ac7.'],
      ['\u0ab8\u0ab0\u0acd\u0ab5\u0abf\u0ab8 \u0a9f\u0ab0\u0acd\u0aae\u0acd\u0ab8', '\u0ab5\u0ab0\u0acd\u0a95\u0ab6\u0acb\u0aaa \u0ab5\u0abf\u0a9d\u0abf\u0a9f \u0ab8\u0ab0\u0acd\u0ab5\u0abf\u0ab8 \u0a89\u0aaa\u0ab2\u0aac\u0acd\u0aa7 \u0a9b\u0ac7?', '\u0ab5\u0ab0\u0acd\u0a95\u0ab6\u0acb\u0aaa \u0ab5\u0abf\u0a9d\u0abf\u0a9f \u0ab8\u0ab0\u0acd\u0ab5\u0abf\u0ab8 \u0a89\u0aaa\u0ab2\u0aac\u0acd\u0aa7 \u0aa8\u0aa5\u0ac0. \u0a97\u0abf\u0aaf\u0ab0\u0aac\u0acb\u0a95\u0acd\u0ab8 \u0a85\u0aa5\u0ab5\u0abe \u0aa1\u0ac7\u0aae\u0ac7\u0a9c \u0aaa\u0abe\u0ab0\u0acd\u0a9f \u0a9a\u0ac7\u0a95\u0abf\u0a82\u0a97, \u0ab0\u0ac0\u0aaa\u0ac7\u0ab0 \u0a85\u0aa8\u0ac7 \u0a95\u0acd\u0ab5\u0acb\u0a9f\u0ac7\u0ab6\u0aa8 \u0aae\u0abe\u0a9f\u0ac7 \u0a85\u0aae\u0abe\u0ab0\u0abe \u0ab5\u0ab0\u0acd\u0a95\u0ab6\u0acb\u0aaa \u0aaa\u0ab0 \u0aae\u0acb\u0a95\u0ab2\u0ab5\u0abe \u0aaa\u0aa1\u0ab6\u0ac7.'],
      ['\u0aae\u0ac7\u0aa8\u0acd\u0aaf\u0ac1\u0aab\u0ac7\u0a95\u0acd\u0a9a\u0ab0\u0abf\u0a82\u0a97', '\u0a95\u0aaf\u0abe \u0a97\u0abf\u0aaf\u0ab0 \u0a85\u0aa8\u0ac7 \u0a97\u0abf\u0aaf\u0ab0\u0aac\u0acb\u0a95\u0acd\u0ab8 \u0a95\u0abe\u0aae \u0a89\u0aaa\u0ab2\u0aac\u0acd\u0aa7 \u0a9b\u0ac7?', '\u0ab5\u0ab0\u0acd\u0aae \u0a97\u0abf\u0aaf\u0ab0 \u0ab8\u0ac7\u0a9f, \u0ab9\u0ac7\u0ab2\u0abf\u0a95\u0ab2 \u0a97\u0abf\u0aaf\u0ab0, \u0ab8\u0acd\u0aaa\u0ab0 \u0a97\u0abf\u0aaf\u0ab0, \u0ab8\u0acd\u0aaa\u0abe\u0a87\u0ab0\u0ab2 \u0aac\u0ac7\u0ab5\u0ab2 \u0a97\u0abf\u0aaf\u0ab0, \u0a97\u0abf\u0aaf\u0ab0 \u0ab6\u0abe\u0aab\u0acd\u0a9f, \u0a95\u0ab8\u0acd\u0a9f\u0aae \u0a97\u0abf\u0aaf\u0ab0 \u0a85\u0aa8\u0ac7 \u0ab9\u0ac7\u0ab5\u0ac0 \u0a97\u0abf\u0aaf\u0ab0\u0aac\u0acb\u0a95\u0acd\u0ab8 \u0ab8\u0ab0\u0acd\u0ab5\u0abf\u0ab8 \u0a89\u0aaa\u0ab2\u0aac\u0acd\u0aa7 \u0a9b\u0ac7.'],
      ['\u0aae\u0ac7\u0aa8\u0acd\u0aaf\u0ac1\u0aab\u0ac7\u0a95\u0acd\u0a9a\u0ab0\u0abf\u0a82\u0a97', '\u0ab8\u0ac7\u0aae\u0acd\u0aaa\u0ab2\u0aa5\u0ac0 \u0a95\u0ab8\u0acd\u0a9f\u0aae \u0a97\u0abf\u0aaf\u0ab0 \u0aac\u0aa8\u0ac0 \u0ab6\u0a95\u0ac7?', '\u0ab8\u0ac7\u0aae\u0acd\u0aaa\u0ab2, \u0aa1\u0acd\u0ab0\u0acb\u0a87\u0a82\u0a97, \u0a9f\u0ac0\u0aa5 \u0a95\u0abe\u0a89\u0aa8\u0acd\u0a9f, \u0aac\u0acb\u0ab0 \u0ab8\u0abe\u0a87\u0a9d, OD, \u0ab5\u0abf\u0aa1\u0acd\u0aa5, \u0a95\u0ac0\u0ab5\u0ac7, \u0aae\u0a9f\u0abf\u0ab0\u0abf\u0aaf\u0ab2 \u0a85\u0aa8\u0ac7 \u0aae\u0ab6\u0ac0\u0aa8 \u0a8f\u0aaa\u0acd\u0ab2\u0abf\u0a95\u0ac7\u0ab6\u0aa8 \u0aaa\u0acd\u0ab0\u0aae\u0abe\u0aa3\u0ac7 \u0a95\u0ab8\u0acd\u0a9f\u0aae \u0a97\u0abf\u0aaf\u0ab0 \u0aac\u0aa8\u0ac0 \u0ab6\u0a95\u0ac7.']
    ]
  },
  hi: {
    next: '\u0906\u0917\u0947',
    back: '\u092a\u0940\u091b\u0947',
    sendPhoto: '\u0935\u094d\u0939\u093e\u091f\u094d\u0938\u090f\u092a \u092a\u0930 \u092b\u094b\u091f\u094b \u092d\u0947\u091c\u0947\u0902',
    serviceSupport: '\u0938\u0930\u094d\u0935\u093f\u0938 \u0938\u092a\u094b\u0930\u094d\u091f',
    faqTitle: '\u0917\u093f\u092f\u0930\u092c\u0949\u0915\u094d\u0938 \u0938\u0930\u094d\u0935\u093f\u0938 FAQ',
    faqText: '\u0930\u093f\u092a\u0947\u092f\u0930, \u092b\u093f\u091f\u093f\u0902\u0917, \u0915\u0938\u094d\u091f\u092e \u0917\u093f\u092f\u0930 \u0914\u0930 \u0915\u094b\u091f\u0947\u0936\u0928 \u0915\u0947 \u0938\u0930\u0932 \u091c\u0935\u093e\u092c.',
    steps: ['\u0938\u093e\u092b \u092b\u094b\u091f\u094b \u092d\u0947\u091c\u0947\u0902', '\u0938\u093e\u0907\u091c \u092f\u093e \u0938\u0948\u0902\u092a\u0932 \u0936\u0947\u092f\u0930 \u0915\u0930\u0947\u0902', '\u0930\u093f\u092a\u0947\u092f\u0930 \u092a\u093e\u0925 \u0915\u0928\u094d\u092b\u0930\u094d\u092e \u0915\u0930\u0947\u0902'],
    helpEyebrow: '\u0905\u092d\u0940 \u092e\u0926\u0926 \u091a\u093e\u0939\u093f\u090f?',
    helpTitle: '\u0917\u093f\u092f\u0930\u092c\u0949\u0915\u094d\u0938 \u0907\u0936\u094d\u092f\u0942 \u0939\u0948?',
    callNow: '\u0915\u0949\u0932 \u0915\u0930\u0947\u0902',
    photoMessage: '\u0928\u092e\u0938\u094d\u0924\u0947 \u0909\u092e\u093f\u092f\u093e\u091c\u0940 \u0917\u093f\u092f\u0930 \u091a\u0915\u094d\u0915\u0930, \u092e\u0948\u0902 \u0938\u0930\u094d\u0935\u093f\u0938 \u0907\u0902\u0938\u094d\u092a\u0947\u0915\u094d\u0936\u0928 \u0915\u0947 \u0932\u093f\u090f \u0917\u093f\u092f\u0930 \u092f\u093e \u0917\u093f\u092f\u0930\u092c\u0949\u0915\u094d\u0938 \u0915\u093e \u092b\u094b\u091f\u094b \u092d\u0947\u091c\u0928\u093e \u091a\u093e\u0939\u0924\u093e \u0939\u0942\u0902.',
    faqs: [
      ['\u0930\u093f\u092a\u0947\u092f\u0930', '\u0917\u093f\u092f\u0930\u092c\u0949\u0915\u094d\u0938 \u0938\u0930\u094d\u0935\u093f\u0938 \u0915\u092c \u091c\u0930\u0942\u0930\u0940 \u0939\u0948?', '\u0938\u094d\u092e\u0942\u0925 \u092a\u094d\u0930\u094b\u0921\u0915\u094d\u0936\u0928, \u0938\u094d\u091f\u0947\u0921\u0940 \u0906\u0909\u091f\u092a\u0941\u091f, \u092c\u0947\u0939\u0924\u0930 \u0932\u093e\u0907\u092b \u0914\u0930 \u092e\u0936\u0940\u0928 \u092a\u0930\u092b\u0949\u0930\u094d\u092e\u0947\u0902\u0938 \u0915\u0947 \u0932\u093f\u090f \u0928\u093f\u092f\u092e\u093f\u0924 \u0938\u0930\u094d\u0935\u093f\u0938 \u0930\u093f\u0915\u092e\u0947\u0902\u0921 \u0915\u0940 \u091c\u093e\u0924\u0940 \u0939\u0948.'],
      ['\u0930\u093f\u092a\u0947\u092f\u0930', '\u0915\u094c\u0928 \u0938\u093e \u0917\u093f\u092f\u0930\u092c\u0949\u0915\u094d\u0938 \u0930\u093f\u092a\u0947\u092f\u0930 \u0915\u093e\u092e \u0909\u092a\u0932\u092c\u094d\u0927 \u0939\u0948?', '\u0907\u0902\u0921\u0938\u094d\u091f\u094d\u0930\u093f\u092f\u0932 \u0917\u093f\u092f\u0930\u092c\u0949\u0915\u094d\u0938 \u0930\u093f\u092a\u0947\u092f\u0930, \u0917\u093f\u092f\u0930 \u0930\u093f\u092a\u094d\u0932\u0947\u0938\u092e\u0947\u0902\u091f, \u092c\u0947\u092f\u0930\u093f\u0902\u0917 \u091a\u0947\u0915, \u092b\u093f\u091f\u093f\u0902\u0917, \u0905\u0932\u093e\u0907\u0928\u092e\u0947\u0902\u091f \u0914\u0930 \u0913\u0935\u0930\u0939\u0949\u0932 \u0915\u093e\u092e \u0909\u092a\u0932\u092c\u094d\u0927 \u0939\u0948.'],
      ['\u0915\u094b\u091f\u0947\u0936\u0928', '\u092b\u093e\u0938\u094d\u091f \u0915\u094b\u091f\u0947\u0936\u0928 \u0915\u0947 \u0932\u093f\u090f \u0915\u094d\u092f\u093e \u091c\u0930\u0942\u0930\u0940 \u0939\u0948?', '\u0924\u0940\u0928 \u0938\u093e\u0907\u0921 \u0938\u0947 \u0938\u093e\u092b \u092b\u094b\u091f\u094b, \u0921\u0948\u092e\u0947\u091c \u092a\u093e\u0930\u094d\u091f \u0915\u094d\u0932\u094b\u091c-\u0905\u092a, \u092e\u0936\u0940\u0928 \u0928\u093e\u092e, \u0917\u093f\u092f\u0930\u092c\u0949\u0915\u094d\u0938 \u091f\u093e\u0907\u092a, \u0938\u093e\u0907\u091c, \u0932\u094b\u0915\u0947\u0936\u0928 \u0914\u0930 \u0905\u0930\u094d\u091c\u0947\u0902\u0938\u0940 \u091c\u0930\u0942\u0930\u0940 \u0939\u0948.'],
      ['\u0938\u0930\u094d\u0935\u093f\u0938 \u091f\u0930\u094d\u092e\u094d\u0938', '\u0935\u0930\u094d\u0915\u0936\u0949\u092a \u0935\u093f\u091c\u093f\u091f \u0938\u0930\u094d\u0935\u093f\u0938 \u0909\u092a\u0932\u092c\u094d\u0927 \u0939\u0948?', '\u0935\u0930\u094d\u0915\u0936\u0949\u092a \u0935\u093f\u091c\u093f\u091f \u0938\u0930\u094d\u0935\u093f\u0938 \u0909\u092a\u0932\u092c\u094d\u0927 \u0928\u0939\u0940\u0902 \u0939\u0948. \u0917\u093f\u092f\u0930\u092c\u0949\u0915\u094d\u0938 \u092f\u093e \u0921\u0948\u092e\u0947\u091c \u092a\u093e\u0930\u094d\u091f \u091a\u0947\u0915\u093f\u0902\u0917, \u0930\u093f\u092a\u0947\u092f\u0930 \u0914\u0930 \u0915\u094b\u091f\u0947\u0936\u0928 \u0915\u0947 \u0932\u093f\u090f \u0935\u0930\u094d\u0915\u0936\u0949\u092a \u092a\u0930 \u092d\u0947\u091c\u0928\u093e \u092a\u0921\u093c\u0947\u0917\u093e.'],
      ['\u092e\u0948\u0928\u094d\u092f\u0941\u092b\u0948\u0915\u094d\u091a\u0930\u093f\u0902\u0917', '\u0915\u094c\u0928 \u0938\u0947 \u0917\u093f\u092f\u0930 \u0914\u0930 \u0917\u093f\u092f\u0930\u092c\u0949\u0915\u094d\u0938 \u0915\u093e\u092e \u0909\u092a\u0932\u092c\u094d\u0927 \u0939\u0948?', '\u0935\u0930\u094d\u092e \u0917\u093f\u092f\u0930 \u0938\u0947\u091f, \u0939\u0947\u0932\u093f\u0915\u0932 \u0917\u093f\u092f\u0930, \u0938\u094d\u092a\u0930 \u0917\u093f\u092f\u0930, \u0938\u094d\u092a\u093e\u0907\u0930\u0932 \u092c\u0947\u0935\u0932 \u0917\u093f\u092f\u0930, \u0917\u093f\u092f\u0930 \u0936\u093e\u092b\u094d\u091f, \u0915\u0938\u094d\u091f\u092e \u0917\u093f\u092f\u0930 \u0914\u0930 \u0939\u0947\u0935\u0940 \u0917\u093f\u092f\u0930\u092c\u0949\u0915\u094d\u0938 \u0938\u0930\u094d\u0935\u093f\u0938 \u0909\u092a\u0932\u092c\u094d\u0927 \u0939\u0948.'],
      ['\u092e\u0948\u0928\u094d\u092f\u0941\u092b\u0948\u0915\u094d\u091a\u0930\u093f\u0902\u0917', '\u0938\u0948\u0902\u092a\u0932 \u0938\u0947 \u0915\u0938\u094d\u091f\u092e \u0917\u093f\u092f\u0930 \u092c\u0928 \u0938\u0915\u0924\u093e \u0939\u0948?', '\u0938\u0948\u0902\u092a\u0932, \u0921\u094d\u0930\u0949\u0907\u0902\u0917, \u091f\u0940\u0925 \u0915\u093e\u0909\u0902\u091f, \u092c\u094b\u0930 \u0938\u093e\u0907\u091c, OD, \u0935\u093f\u0921\u094d\u0925, \u0915\u0940\u0935\u0947, \u092e\u091f\u0947\u0930\u093f\u092f\u0932 \u0914\u0930 \u092e\u0936\u0940\u0928 \u090f\u092a\u094d\u0932\u093f\u0915\u0947\u0936\u0928 \u0915\u0947 \u0939\u093f\u0938\u093e\u092c \u0938\u0947 \u0915\u0938\u094d\u091f\u092e \u0917\u093f\u092f\u0930 \u092c\u0928 \u0938\u0915\u0924\u093e \u0939\u0948.']
    ]
  }
};

export default function Services() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('');
  const [formStep, setFormStep] = useState(1);
  const { content, language } = useLanguage();
  const copy = pageCopy[language] || pageCopy.en;
  const photoMessage = encodeURIComponent(copy.photoMessage);

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setStatus(content.form.serviceSending);
    try {
      const response = await fetch(`${API_BASE}/api/service-booking`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          subject: `Service Inspection - ${form.gearboxType}`,
          type: 'service-booking'
        })
      });
      if (!response.ok) throw new Error('Failed');
      setStatus(content.form.serviceSent);
      setForm(empty);
      setFormStep(1);
      event.target.reset();
    } catch {
      setStatus(content.form.error);
    }
  }

  return (
    <>
      <section className="section-pad">
        <div className="container-industrial">
          <SectionHeader eyebrow={content.pages.services[0]} title={content.pages.services[3]} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {content.services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.article className="industrial-card min-h-72" key={service.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.03 }}>
                  <div className="relative z-10 mb-5 h-44 overflow-hidden rounded-2xl bg-softmint">
                    <img className="h-full w-full object-cover transition duration-500 hover:scale-105" src={serviceImages[index % serviceImages.length]} alt={`${service.title} real service reference`} loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-bluebrand/65 via-transparent to-transparent" />
                    <Icon className="absolute bottom-3 left-3 text-white" size={30} />
                  </div>
                  <h2 className="relative z-10 mt-5 text-2xl font-black uppercase leading-tight text-bluebrand">{service.title}</h2>
                  <p className="relative z-10 mt-3 font-semibold leading-7 text-steel">{service.text}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative z-[60] overflow-hidden border-y-[6px] border-geargreen bg-[#063f2b] py-16 text-white md:py-20">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(30,155,99,0.96),rgba(6,63,43,0.98)_44%,rgba(16,28,98,0.92)),linear-gradient(90deg,rgba(255,255,255,0.09)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[length:auto,42px_42px,42px_42px]" />
        <div className="absolute inset-x-0 top-0 h-1 bg-mint" />

        <div className="container-industrial relative grid items-center gap-9 lg:grid-cols-[0.78fr_1.22fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="inline-flex items-center gap-2 rounded-lg border border-mint/60 bg-geargreen px-3 py-2 text-xs font-black uppercase tracking-[0.18em] text-white shadow-[0_16px_36px_rgba(0,0,0,0.22)]">
              <ShieldCheck size={17} /> ISO Certificate
            </p>
            <h2 className="mt-6 max-w-xl text-4xl font-black uppercase leading-[0.95] text-white md:text-6xl">
              ISO 9001:2015 <span className="text-mint">Certified</span>
            </h2>
            <p className="mt-5 max-w-xl text-base font-semibold leading-8 text-white/82">
              Quality Management System certificate for Umiyaji Gear Chakkar manufacturing and gearbox service work.
            </p>
            <div className="mt-6 grid max-w-xl gap-3 sm:grid-cols-3">
              {['Certified', 'Verified PDF', 'Quality System'].map((item) => (
                <span className="rounded-lg border border-mint/35 bg-white/10 px-3 py-3 text-center text-xs font-black uppercase tracking-[0.08em] text-mint shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]" key={item}>
                  {item}
                </span>
              ))}
            </div>
            <a
              className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-mint bg-mint px-6 font-black uppercase text-bluebrand shadow-[0_18px_38px_rgba(0,0,0,0.22)] transition hover:-translate-y-0.5 hover:bg-white"
              href={isoCertificateHref}
              rel="noreferrer"
              target="_blank"
            >
              <ShieldCheck size={18} /> View ISO Certificate
            </a>
          </motion.div>

          <motion.a
            className="group relative z-50 block w-fit max-w-full justify-self-center overflow-visible rounded-lg border-4 border-mint bg-white p-3 shadow-[0_34px_95px_rgba(0,0,0,0.34),0_0_0_10px_rgba(183,227,212,0.20)] transition hover:-translate-y-1 hover:shadow-[0_40px_110px_rgba(0,0,0,0.40),0_0_0_12px_rgba(183,227,212,0.28)] lg:mr-20 lg:justify-self-end"
            href={isoCertificateHref}
            initial={{ opacity: 0, y: 24 }}
            rel="noreferrer"
            target="_blank"
            viewport={{ once: true }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            <span className="absolute -left-1 -top-5 rounded-lg border border-mint bg-geargreen px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-white shadow-[0_14px_28px_rgba(0,0,0,0.24)]">
              Official ISO 9001
            </span>
            <img
              alt="ISO 9001:2015 certificate for Umiyaji Gear Chakkar"
              className="h-auto max-h-[660px] max-w-full rounded-md object-contain transition duration-500 group-hover:scale-[1.01]"
              loading="lazy"
              src={isoCertificateImage}
            />
          </motion.a>
        </div>
      </section>

      <section className="border-y border-white/70 bg-white/45 py-28 backdrop-blur">
        <div className="container-industrial grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader eyebrow={content.common.serviceInspection} title={content.home.ctaTitle} text={content.pages.services[2]} />
          <form className="industrial-card grid gap-4" onSubmit={submit}>
            <div className="relative z-10 flex gap-2">
              {[1, 2].map((step) => (
                <span className={`h-2 flex-1 rounded-full ${formStep >= step ? 'bg-accentred' : 'bg-bluebrand/10'}`} key={step} />
              ))}
            </div>
            {formStep === 1 ? (
              <>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="font-black uppercase text-bluebrand">{content.form.customerName}<input className="industrial-input mt-2" name="name" value={form.name} onChange={update} required /></label>
                  <label className="font-black uppercase text-bluebrand">{content.form.companyName}<input className="industrial-input mt-2" name="company" value={form.company} onChange={update} /></label>
                  <label className="font-black uppercase text-bluebrand">{content.form.phoneNumber}<input className="industrial-input mt-2" name="phone" value={form.phone} onChange={update} required /></label>
                </div>
                <p className="relative z-10 microcopy">{content.common.responseNote}</p>
                <button className="btn-primary relative z-10 w-fit" type="button" onClick={() => setFormStep(2)}>{copy.next} <ArrowRight size={18} /></button>
              </>
            ) : (
              <>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="font-black uppercase text-bluebrand">{content.form.location}<input className="industrial-input mt-2" name="location" value={form.location} onChange={update} required /></label>
                  <label className="font-black uppercase text-bluebrand">{content.form.gearboxType}<input className="industrial-input mt-2" name="gearboxType" value={form.gearboxType} onChange={update} required /></label>
                </div>
                <label className="font-black uppercase text-bluebrand">{content.form.problemDescription}<textarea className="industrial-input mt-2" name="message" value={form.message} onChange={update} rows="5" required /></label>
                <label className="font-black uppercase text-bluebrand">{content.form.urgency}
                  <select className="industrial-input mt-2" name="urgency" value={form.urgency} onChange={update}>
                    <option value="normal">{content.form.normal}</option>
                    <option value="urgent">{content.form.urgent}</option>
                    <option value="emergency">{content.form.emergency}</option>
                  </select>
                </label>
              </>
            )}
            <div className="relative z-10 flex flex-wrap gap-3">
              {formStep === 2 && <button className="btn-secondary w-fit" type="button" onClick={() => setFormStep(1)}>{copy.back}</button>}
              {formStep === 2 && <button className="btn-primary w-fit" type="submit">{content.common.serviceInspection} <ArrowRight size={18} /></button>}
              <a className="btn-secondary w-fit" href={`https://wa.me/919429400690?text=${photoMessage}`} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> {copy.sendPhoto}
              </a>
            </div>
            {status && <p className="relative z-10 font-bold text-steel">{status}</p>}
          </form>
        </div>
      </section>

      <section className="relative overflow-hidden bg-softmint py-24">
        <div className="container-industrial relative z-10">
          <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-end">
            <div>
              <p className="premium-kicker pb-3">{copy.serviceSupport}</p>
              <h2 className="mt-6 text-4xl font-black uppercase leading-tight text-bluebrand md:text-5xl">{copy.faqTitle}</h2>
              <p className="mt-5 max-w-2xl text-lg font-semibold leading-8 text-steel">
                {copy.faqText}
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {copy.steps.map((label, index) => (
                <div className="rounded-2xl border border-white/80 bg-white/80 p-4 shadow-premium backdrop-blur" key={label}>
                  <span className="text-sm font-black uppercase tracking-[0.16em] text-accentred">{String(index + 1).padStart(2, '0')}</span>
                  <p className="mt-2 text-sm font-black uppercase leading-tight text-bluebrand">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-2">
            {copy.faqs.map(([category, question, answer], index) => (
              <motion.article
                className="relative min-h-[150px] overflow-hidden rounded-[1.35rem] border border-white/80 bg-white p-6 shadow-premium"
                key={question}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ delay: index * 0.025 }}
              >
                <div className="absolute left-0 top-0 h-full w-1.5 bg-accentred" />
                <p className="text-[11px] font-black uppercase tracking-[0.16em] text-accentred">{category}</p>
                <h3 className="mt-2 text-lg font-black leading-snug text-bluebrand md:text-xl">{question}</h3>
                <p className="mt-3 text-base font-semibold leading-8 text-steel">{answer}</p>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[1.35rem] border border-white/80 bg-white/80 p-6 shadow-premium backdrop-blur md:flex-row md:items-center md:p-7">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.16em] text-accentred">{copy.helpEyebrow}</p>
              <h3 className="mt-2 text-2xl font-black uppercase text-bluebrand">{copy.helpTitle}</h3>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a className="btn-primary w-full sm:w-fit" href="tel:+919429400690">
                <Phone size={18} /> {copy.callNow}
              </a>
              <a className="btn-secondary w-full sm:w-fit" href={`https://wa.me/919429400690?text=${photoMessage}`} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> {copy.sendPhoto}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
