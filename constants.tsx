
import React from 'react';
import { Service } from './types';

export const SERVICES: Service[] = [
  {
    id: 'web-development',
    title: 'Modern Web Development',
    shortDesc: 'Scalable, high-performance web applications built for the future.',
    longDesc: 'Our web development team crafts bespoke digital experiences using the latest technology stacks. From high-conversion landing pages to complex enterprise SaaS platforms, we ensure your web presence is fast, responsive, and secure.',
    icon: '💻',
    keywords: ['React Development', 'Next.js', 'E-commerce Solutions', 'Full Stack Development', 'Node.js', 'TypeScript'],
    benefits: ['Mobile-first responsiveness', 'Lightning-fast load times', 'SEO-optimized architecture'],
    features: ['Custom CMS Integration', 'PWA Development', 'API Design & Integration', 'Real-time Dashboards']
  },
  {
    id: 'ui-ux-design',
    title: 'Strategic UI/UX Design',
    shortDesc: 'User-centric designs that convert visitors into loyal customers.',
    longDesc: 'We believe design is more than just aesthetics; it is about solving problems and creating intuitive journeys. Our UI/UX experts conduct deep user research to build interfaces that resonate with your target audience.',
    icon: '🎨',
    keywords: ['User Research', 'Wireframing', 'Prototyping', 'Visual Design', 'Interaction Design', 'Usability Testing'],
    benefits: ['Reduced bounce rates', 'Enhanced user satisfaction', 'Higher conversion rates'],
    features: ['Interactive Prototypes', 'Design Systems', 'Mobile App UI', 'Conversion Rate Optimization']
  },
  {
    id: 'digital-security',
    title: 'Digital Security & Compliance',
    shortDesc: 'Protecting your digital assets with enterprise-grade security.',
    longDesc: 'In an era of increasing cyber threats, DigiRise provides robust security frameworks to safeguard your business. We implement zero-trust architectures and continuous monitoring to stay ahead of potential risks.',
    icon: '🛡️',
    keywords: ['Cybersecurity', 'SSL Certification', 'Penetration Testing', 'Cloud Security', 'Compliance Audits', 'Encryption'],
    benefits: ['Peace of mind', 'Regulatory compliance (GDPR/HIPAA)', 'Protection against data breaches'],
    features: ['Threat Detection', 'Identity Management', 'Incident Response', 'Security Consulting']
  },
  {
    id: 'cloud-services',
    title: 'Cloud Computing & DevOps',
    shortDesc: 'Seamlessly migrate and scale your business in the cloud.',
    longDesc: 'Maximize your operational efficiency with our expert cloud services. Whether it is AWS, Azure, or Google Cloud, we help you optimize costs and improve reliability through advanced DevOps practices.',
    icon: '☁️',
    keywords: ['AWS Management', 'Google Cloud', 'Azure Solutions', 'Kubernetes', 'CI/CD Pipelines', 'Serverless'],
    benefits: ['Unlimited scalability', 'High availability', 'Cost optimization'],
    features: ['Infrastructure as Code', 'Cloud Migration', 'Database Management', 'Automated Backups']
  },
  {
    id: 'digital-marketing',
    title: '360° Digital Marketing',
    shortDesc: 'Data-driven marketing strategies to dominate your industry.',
    longDesc: 'Grow your brand with a comprehensive marketing approach. We blend SEO, PPC, and Social Media strategies to ensure your business stands out in the local pack and global search results.',
    icon: '🚀',
    keywords: ['SEO Optimization', 'Local Search Ranking', 'PPC Management', 'Content Marketing', 'Social Media Strategy', 'Email Automation'],
    benefits: ['Increased brand visibility', 'Consistent lead generation', 'Better ROI on ad spend'],
    features: ['Technical SEO Audits', 'Local Pack 3 Strategy', 'Meta Ad Campaigns', 'Influencer Partnerships']
  }
];

export const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Web Dev', href: '/#/service/web-development' },
  { name: 'UI/UX', href: '/#/service/ui-ux-design' },
  { name: 'Security', href: '/#/service/digital-security' },
  { name: 'Cloud', href: '/#/service/cloud-services' },
  { name: 'Marketing', href: '/#/service/digital-marketing' },
  { name: 'Contact', href: '/#/contact' }
];
