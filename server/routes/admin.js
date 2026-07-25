const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/adminController');

// All routes behind auth
router.use(auth);

// Singletons
router.put('/personal', c.updatePersonal);
router.put('/hero', c.updateHero);

// CRUD: Stats
router.get('/stats', c.stats.getAll);
router.post('/stats', c.stats.create);
router.put('/stats/:id', c.stats.update);
router.delete('/stats/:id', c.stats.remove);

// CRUD: Work
router.get('/work', c.work.getAll);
router.post('/work', c.work.create);
router.put('/work/:id', c.work.update);
router.delete('/work/:id', c.work.remove);

// CRUD: Impact
router.get('/impact', c.impact.getAll);
router.post('/impact', c.impact.create);
router.put('/impact/:id', c.impact.update);
router.delete('/impact/:id', c.impact.remove);

// CRUD: Process
router.get('/process', c.process.getAll);
router.post('/process', c.process.create);
router.put('/process/:id', c.process.update);
router.delete('/process/:id', c.process.remove);

// CRUD: Testimonials
router.get('/testimonials', c.testimonials.getAll);
router.post('/testimonials', c.testimonials.create);
router.put('/testimonials/:id', c.testimonials.update);
router.delete('/testimonials/:id', c.testimonials.remove);

// CRUD: Offers
router.get('/offers', c.offers.getAll);
router.post('/offers', c.offers.create);
router.put('/offers/:id', c.offers.update);
router.delete('/offers/:id', c.offers.remove);

// CRUD: FAQ
router.get('/faq', c.faq.getAll);
router.post('/faq', c.faq.create);
router.put('/faq/:id', c.faq.update);
router.delete('/faq/:id', c.faq.remove);

// CRUD: Custom Sections
router.get('/custom-sections', c.customSections.getAll);
router.post('/custom-sections', c.customSections.create);
router.put('/custom-sections/:id', c.customSections.update);
router.delete('/custom-sections/:id', c.customSections.remove);

// Site Settings
router.get('/settings', c.getSiteSettings);
router.put('/settings', c.updateSiteSettings);

module.exports = router;
