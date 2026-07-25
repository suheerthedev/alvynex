require('dotenv').config();
const connectDB = require('./config/db');
const Admin = require('./models/Admin');
const Personal = require('./models/Personal');
const Hero = require('./models/Hero');
const Stat = require('./models/Stat');
const WorkItem = require('./models/WorkItem');
const ImpactItem = require('./models/ImpactItem');
const ProcessStep = require('./models/ProcessStep');
const Testimonial = require('./models/Testimonial');
const Offer = require('./models/Offer');
const FaqItem = require('./models/FaqItem');
const SiteSettings = require('./models/SiteSettings');
const CustomSection = require('./models/CustomSection');

const seedData = {
    personal: {
        name: "Alvynex",
        shortName: "ALVYNEX",
        title: "B2B SaaS Video Editing Agency",
        email: "hello@alvynex.com",
        phone: "+1 000-000-0000",
        location: "Remote / Worldwide",
        instagram: "https://instagram.com/alvynex",
        youtube: "https://youtube.com/@alvynex",
        twitter: "https://twitter.com/alvynex",
        linkedin: "https://linkedin.com/company/alvynex",
    },
    hero: {
        greeting: "B2B SaaS Video Production",
        title: 'We make <em>launch</em> videos for virality &amp; <em>demo</em> videos for conversions.',
        subtitle: "Alvynex helps SaaS companies turn feature launches and product walkthroughs into videos that convert — from script to final cut.",
        videoUrl: "",
    },
    stats: [
        { number: "20+", label: "Clients Served", order: 0 },
        { number: "150k+", label: "Views Generated", order: 1 },
        { number: "6", label: "Industries Served", order: 2 },
    ],
    work: [
        { title: "Product Launch Reel", tag: "Product Launch", tagColor: "pink", description: "A fast-paced launch video built to spread across social the day a feature ships.", videoUrl: "", thumbnail: "", order: 0 },
        { title: "Feature Walkthrough", tag: "Product Demo", tagColor: "cyan", description: "A clear, guided walkthrough of a core product feature built to convert trial signups.", videoUrl: "", thumbnail: "", order: 1 },
        { title: "Onboarding Explainer", tag: "Product Demo", tagColor: "cyan", description: "A short explainer used inside the app to raise activation rates for new users.", videoUrl: "", thumbnail: "", order: 2 },
        { title: "App Launch Teaser", tag: "Product Launch", tagColor: "pink", description: "A teaser video that built hype ahead of a public product launch.", videoUrl: "", thumbnail: "", order: 3 },
        { title: "Investor Update Video", tag: "Product Demo", tagColor: "cyan", description: "A polished update video summarizing traction and roadmap for stakeholders.", videoUrl: "", thumbnail: "", order: 4 },
        { title: "Feature Announcement", tag: "Product Launch", tagColor: "pink", description: "A punchy announcement video for a major feature release.", videoUrl: "", thumbnail: "", order: 5 },
    ],
    impact: [
        { clientName: "Placeholder Client A", metric: "60k+ views", thumbnail: "", videoUrl: "", order: 0 },
        { clientName: "Placeholder Client B", metric: "400+ signups", thumbnail: "", videoUrl: "", order: 1 },
        { clientName: "Placeholder Client C", metric: "6k+ views", thumbnail: "", videoUrl: "", order: 2 },
        { clientName: "Placeholder Client D", metric: "25k+ views", thumbnail: "", videoUrl: "", order: 3 },
    ],
    process: [
        { title: "Discovery and Strategy", place: "", description: "We start by getting deep into your product. One intake form is all it takes — we learn how it works, who it's for, and what makes it different. From there we define the creative direction and map out exactly what we're building together.", order: 0 },
        { title: "Production", place: "", description: "Our creative team spends days inside your product — digging through reviews, competitor content, and user feedback to find exactly what your buyers care about. Script first, your approval second, storyboard third. Then our editors get to work and hand you a finished launch or demo video.", order: 1 },
        { title: "Influencer Management", place: "(For Organic Launch Campaign clients only)", description: "While production is running, our team is already vetting and locking down the right creators for your launch — people whose audience matches your exact buyer. By the time your video is ready, your distribution network is already in place.", order: 2 },
        { title: "Launch Day", place: "(For Organic Launch Campaign clients only)", description: "We coordinate your video release, your creator network, and your personal network — investors, teammates, early users — into one synchronized launch moment. Everything drops together so the algorithm sees a spike, and that spike is what turns a good video into a viral one.", order: 3 },
    ],
    testimonials: [
        { quote: "Our launch video blew up and we didn't even have to promote it ourselves — 60k+ views in the first week.", name: "Placeholder Name", role: "Founder, Placeholder SaaS", avatar: "", order: 0 },
        { quote: "Explaining our product used to take a 10-minute call. Now I just send the Alvynex video and replies roll in.", name: "Placeholder Name", role: "Founder, Placeholder App", avatar: "", order: 1 },
        { quote: "Elite-level storytelling with zero handholding needed on our end. It's amazing how easy they made it look.", name: "Placeholder Name", role: "Head of Growth, Placeholder Inc.", avatar: "", order: 2 },
        { quote: "Our product is genuinely hard to explain. Alvynex took the chaos and turned it into something people actually watch to the end.", name: "Placeholder Name", role: "Co-founder, Placeholder Labs", avatar: "", order: 3 },
        { quote: "We've worked with the team a few times now — never missed a deadline, and every video felt like they understood our brand.", name: "Placeholder Name", role: "Marketing Lead, Placeholder Co.", avatar: "", order: 4 },
        { quote: "Crypto meets AI isn't easy to market, but Alvynex made it click for our audience.", name: "Placeholder Name", role: "Digital Entrepreneur", avatar: "", order: 5 },
    ],
    offers: [
        {
            title: "Product Launch Video",
            description: "Quick introduction to launch your product or feature",
            features: ["30-45 sec launch video", "2 revisions included", "Scripting + storyboarding", "Voiceover included"],
            ctaText: "I need this",
            ctaLink: "#booking",
            order: 0,
        },
        {
            title: "Product Demo Video",
            description: "Explain your product clearly and build trust",
            features: ["60-75 sec detailed walkthrough", "2 revisions included", "Scripting + storyboarding", "Native product UI animation", "Voiceover included"],
            ctaText: "I need this",
            ctaLink: "#booking",
            order: 1,
        },
        {
            title: "Bulk Creative Videos",
            description: "For companies needing a high volume of videos",
            features: ["1 launch video + 1 demo video", "3 revisions included", "16:9 and 9:16 formats", "Discounted per-video cost"],
            ctaText: "I need this",
            ctaLink: "#booking",
            order: 2,
        },
    ],
    faq: [
        { question: "What is your Organic Launch Campaign?", answer: "It's a launch video paired with a network of creators and your own personal network, coordinated to release at the same time — so the algorithm sees a spike in activity around your launch.", order: 0 },
        { question: "How is that different from just a launch video?", answer: "A launch video on its own still needs an audience. The Organic Launch Campaign adds the distribution — vetted creators and a synchronized release — so the video actually gets seen.", order: 1 },
        { question: "Do you offer voiceovers in different accents or languages?", answer: "Yes — let us know the accent, language, or tone you're going for and we'll match a voiceover to it.", order: 2 },
        { question: "How long will it take?", answer: "Most launch and demo videos are delivered within 1-2 weeks of final script approval, depending on complexity and revisions.", order: 3 },
        { question: "Do you offer monthly packages?", answer: "Yes, the Bulk Creative Videos package is built for teams that need a steady stream of videos every month at a discounted per-video rate.", order: 4 },
        { question: "How do you learn about my product?", answer: "A short intake form to start, then our team digs into your product, competitors, and user feedback before we ever write a script.", order: 5 },
        { question: "Do you have a physical office or are you fully remote?", answer: "We're fully remote and work with SaaS teams worldwide.", order: 6 },
    ],
};

async function seed() {
    await connectDB();
    console.log('Clearing existing data...');

    await Promise.all([
        Admin.deleteMany({}),
        Personal.deleteMany({}),
        Hero.deleteMany({}),
        Stat.deleteMany({}),
        WorkItem.deleteMany({}),
        ImpactItem.deleteMany({}),
        ProcessStep.deleteMany({}),
        Testimonial.deleteMany({}),
        Offer.deleteMany({}),
        FaqItem.deleteMany({}),
        SiteSettings.deleteMany({}),
        CustomSection.deleteMany({}),
    ]);

    console.log('Seeding...');

    // Create admin
    const passwordHash = await Admin.hashPassword(process.env.ADMIN_PASSWORD || 'admin123');
    await Admin.create({ username: process.env.ADMIN_USERNAME || 'admin', passwordHash });

    // Create all data
    await Promise.all([
        Personal.create(seedData.personal),
        Hero.create(seedData.hero),
        Stat.insertMany(seedData.stats),
        WorkItem.insertMany(seedData.work),
        ImpactItem.insertMany(seedData.impact),
        ProcessStep.insertMany(seedData.process),
        Testimonial.insertMany(seedData.testimonials),
        Offer.insertMany(seedData.offers),
        FaqItem.insertMany(seedData.faq),
        SiteSettings.create({}),
    ]);

    console.log('Seed complete!');
    console.log(`Admin user: ${process.env.ADMIN_USERNAME || 'admin'}`);
    console.log(`Admin password: ${process.env.ADMIN_PASSWORD || 'admin123'}`);
    process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
