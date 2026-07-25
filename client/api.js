/**
 * API Abstraction Layer
 *
 * Fetches from the backend server.
 * Falls back to static PORTFOLIO data (data.js) if the server is unreachable.
 */

const API = {
    baseUrl: window.location.hostname === 'localhost' ? 'http://localhost:5000' : 'https://suheer-portfolio-api.onrender.com',

    async _fetch(path) {
        try {
            const res = await fetch(`${this.baseUrl}/api${path}`);
            if (!res.ok) throw new Error(res.statusText);
            return await res.json();
        } catch {
            return null;
        }
    },

    async getPersonal() {
        return (await this._fetch('/personal')) || PORTFOLIO.personal;
    },

    async getHero() {
        return (await this._fetch('/hero')) || PORTFOLIO.hero;
    },

    async getStats() {
        return (await this._fetch('/stats')) || PORTFOLIO.stats;
    },

    async getWork() {
        return (await this._fetch('/work')) || PORTFOLIO.work;
    },

    async getImpact() {
        return (await this._fetch('/impact')) || PORTFOLIO.impact;
    },

    async getProcess() {
        return (await this._fetch('/process')) || PORTFOLIO.process;
    },

    async getTestimonials() {
        return (await this._fetch('/testimonials')) || PORTFOLIO.testimonials;
    },

    async getOffers() {
        return (await this._fetch('/offers')) || PORTFOLIO.offers;
    },

    async getFaq() {
        return (await this._fetch('/faq')) || PORTFOLIO.faq;
    },

    async getSiteSettings() {
        return (await this._fetch('/settings')) || {};
    },

    async getCustomSections() {
        return (await this._fetch('/custom-sections')) || [];
    },
};
