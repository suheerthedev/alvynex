const Personal = require('../models/Personal');
const Hero = require('../models/Hero');
const Stat = require('../models/Stat');
const WorkItem = require('../models/WorkItem');
const ImpactItem = require('../models/ImpactItem');
const ProcessStep = require('../models/ProcessStep');
const Testimonial = require('../models/Testimonial');
const Offer = require('../models/Offer');
const FaqItem = require('../models/FaqItem');
const SiteSettings = require('../models/SiteSettings');
const CustomSection = require('../models/CustomSection');

exports.getPersonal = async (req, res) => {
    try {
        const data = await Personal.findOne().lean();
        res.json(data || {});
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getHero = async (req, res) => {
    try {
        const data = await Hero.findOne().lean();
        res.json(data || {});
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getStats = async (req, res) => {
    try {
        const data = await Stat.find().sort('order').lean();
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getWork = async (req, res) => {
    try {
        const data = await WorkItem.find().sort('order').lean();
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getImpact = async (req, res) => {
    try {
        const data = await ImpactItem.find().sort('order').lean();
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getProcess = async (req, res) => {
    try {
        const data = await ProcessStep.find().sort('order').lean();
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getTestimonials = async (req, res) => {
    try {
        const data = await Testimonial.find().sort('order').lean();
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getOffers = async (req, res) => {
    try {
        const data = await Offer.find().sort('order').lean();
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getFaq = async (req, res) => {
    try {
        const data = await FaqItem.find().sort('order').lean();
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getSiteSettings = async (req, res) => {
    try {
        let data = await SiteSettings.findOne().lean();
        if (!data) data = await SiteSettings.create({});
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getCustomSections = async (req, res) => {
    try {
        const data = await CustomSection.find({ enabled: true }).sort('order').lean();
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
};
