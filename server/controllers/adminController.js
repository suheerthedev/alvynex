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

// ─── Singleton Updates ─────────────────────────────

exports.updatePersonal = async (req, res) => {
    try {
        const data = await Personal.findOneAndUpdate({}, req.body, { new: true, upsert: true });
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.updateHero = async (req, res) => {
    try {
        const data = await Hero.findOneAndUpdate({}, req.body, { new: true, upsert: true });
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// ─── Generic CRUD Factory ──────────────────────────

function crudController(Model) {
    return {
        async getAll(req, res) {
            try {
                const data = await Model.find().sort('order').lean();
                res.json(data);
            } catch (err) { res.status(500).json({ error: err.message }); }
        },
        async create(req, res) {
            try {
                const count = await Model.countDocuments();
                const data = await Model.create({ ...req.body, order: req.body.order ?? count });
                res.status(201).json(data);
            } catch (err) { res.status(500).json({ error: err.message }); }
        },
        async update(req, res) {
            try {
                const data = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true });
                if (!data) return res.status(404).json({ error: 'Not found' });
                res.json(data);
            } catch (err) { res.status(500).json({ error: err.message }); }
        },
        async remove(req, res) {
            try {
                const data = await Model.findByIdAndDelete(req.params.id);
                if (!data) return res.status(404).json({ error: 'Not found' });
                res.json({ success: true });
            } catch (err) { res.status(500).json({ error: err.message }); }
        },
    };
}

exports.stats = crudController(Stat);
exports.work = crudController(WorkItem);
exports.impact = crudController(ImpactItem);
exports.process = crudController(ProcessStep);
exports.testimonials = crudController(Testimonial);
exports.offers = crudController(Offer);
exports.faq = crudController(FaqItem);
exports.customSections = crudController(CustomSection);

// ─── Site Settings ─────────────────────────────────

exports.getSiteSettings = async (req, res) => {
    try {
        let data = await SiteSettings.findOne().lean();
        if (!data) data = await SiteSettings.create({});
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.updateSiteSettings = async (req, res) => {
    try {
        const data = await SiteSettings.findOneAndUpdate({}, req.body, { new: true, upsert: true });
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
};
