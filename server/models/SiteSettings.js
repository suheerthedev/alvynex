const mongoose = require('mongoose');

const sectionConfigSchema = new mongoose.Schema({
    enabled: { type: Boolean, default: true },
    showGradient: { type: Boolean, default: false },
    gradientColor: { type: String, default: '#00e5ff' },
    gradientPosition: { type: String, enum: ['left', 'center', 'right', 'bottom-left', 'bottom-right'], default: 'center' },
}, { _id: false });

const siteSettingsSchema = new mongoose.Schema({
    accentColor: { type: String, default: '#00e5ff' },
    footerText: { type: String, default: 'Alvynex. All rights reserved.' },
    seoTitle: { type: String, default: 'Alvynex | B2B SaaS Video Editing Agency' },
    seoDescription: { type: String, default: 'Alvynex makes launch videos for virality and demo videos for conversions — built for B2B SaaS companies.' },
    calendlyUrl: { type: String, default: 'https://calendly.com/alvynex/intro-call' },
    sectionOrder: { type: [String], default: ['hero', 'work', 'impact', 'process', 'testimonials', 'offers', 'faq', 'booking'] },
    sections: {
        hero: { type: sectionConfigSchema, default: () => ({ enabled: true, showGradient: true, gradientColor: '#00e5ff', gradientPosition: 'center' }) },
        work: { type: sectionConfigSchema, default: () => ({ enabled: true, showGradient: false }) },
        impact: { type: sectionConfigSchema, default: () => ({ enabled: true, showGradient: false }) },
        process: { type: sectionConfigSchema, default: () => ({ enabled: true, showGradient: true, gradientColor: '#0077b6', gradientPosition: 'bottom-left' }) },
        testimonials: { type: sectionConfigSchema, default: () => ({ enabled: true, showGradient: false }) },
        offers: { type: sectionConfigSchema, default: () => ({ enabled: true, showGradient: false }) },
        faq: { type: sectionConfigSchema, default: () => ({ enabled: true, showGradient: false }) },
        booking: { type: sectionConfigSchema, default: () => ({ enabled: true, showGradient: true, gradientColor: '#00e5ff', gradientPosition: 'center' }) },
    },
}, { timestamps: true });

module.exports = mongoose.model('SiteSettings', siteSettingsSchema);
