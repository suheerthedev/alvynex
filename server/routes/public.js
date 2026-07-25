const router = require('express').Router();
const c = require('../controllers/publicController');

router.get('/personal', c.getPersonal);
router.get('/hero', c.getHero);
router.get('/stats', c.getStats);
router.get('/work', c.getWork);
router.get('/impact', c.getImpact);
router.get('/process', c.getProcess);
router.get('/testimonials', c.getTestimonials);
router.get('/offers', c.getOffers);
router.get('/faq', c.getFaq);
router.get('/settings', c.getSiteSettings);
router.get('/custom-sections', c.getCustomSections);

module.exports = router;
