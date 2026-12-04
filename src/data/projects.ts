export interface Project {
  id: string;
  number?: string;
  client?: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  tags: string[];
  image: string;
  results: string[];
  challenge: string;
  solution: string;
  solutionPoints?: string[];
}

export const projects: Project[] = [
  {
    id: "one-science-nutrition",
    client: "ONE SCIENCE NUTRITION",
    title: "CAMPAIGNS THAT CONVERT.",
    category: "Campaign Strategy · Content Marketing",
    description:
      "Worked closely with the brand owners on content strategy, campaign planning and execution, contributing to product storytelling, creative concepts, scripting and video production.",
    longDescription: "",
    tags: [
      "Campaign Planning",
      "Copywriting",
      "Video Scripting",
      "Creative Strategy",
      "Lead Generation"
    ],
    image: "https://i.ibb.co/YnXD1J9/gjhgvjhhhhhhhhhh.png",
    challenge:
      "With a relatively limited product range, the challenge was to keep the audience interested without repeatedly presenting the same products through similar content. While celebrity associations and a strong marketing budget offered an advantage, the brand needed fresh ways to communicate product value and maintain audience engagement.",
    solution: "",
    solutionPoints: [
      "Shifted the content approach towards informative and engaging product storytelling.",
      "Explored creative ways to showcase products through recipes, practical applications and different usage ideas.",
      "Developed short-form video concepts to make product information easier to understand.",
      "Leveraged celebrity associations and influencer collaborations to strengthen product recognition.",
      "Scripted and copywrote video shoots, including campaigns featuring Tiger Shroff.",
      "Collaborated directly with brand owners on campaign concepts, planning and execution."
    ],
    results: [
      "Campaigns contributed to increased enquiries and lead generation.",
      "Campaign performance reached up to ₹3 lakh in a single day.",
      "Introduced more varied product-focused content and campaign formats.",
      "Developed celebrity-led and informative campaign creatives."
    ]
  },
  {
    id: "saalvi-by-karigar",
    client: "SAALVI BY KARIGAR",
    title: "FROM VISIBILITY TO RECOGNITION.",
    category: "Organic Growth · Social Media",
    description:
      "Contributed to strengthening the brand's Instagram presence through content planning, creative campaigns, brand storytelling and audience engagement.",
    longDescription: "",
    tags: [
      "Instagram Growth",
      "Content Strategy",
      "Brand Storytelling",
      "Social Media Marketing"
    ],
    image: "https://i.ibb.co/jk0qHZ5m/7e36c5b3-7318-4bf0-98ee-ca5d80439f81.png",
    challenge:
      "As a premium footwear brand, Saalvi needed to communicate the quality and craftsmanship behind its products while building consumer trust. The challenge was to help potential customers understand the value of the footwear beyond its appearance and price point.",
    solution: "",
    solutionPoints: [
      "Introduced customer reviews and testimonials through Instagram Stories and highlights to build transparency and social proof.",
      "Made customer experiences a visible part of the brand's communication.",
      "Explored visually engaging, process-driven content showcasing how the footwear was made.",
      "Developed satisfying, detail-oriented Reels around craftsmanship and production to capture attention and encourage viewers to keep watching.",
      "Focused on shareable creatives and content that reinforced the brand's premium positioning."
    ],
    results: [
      "Instagram following grew from approximately 57K to 64.7K in three months.",
      "Strengthened the brand's social proof through publicly shared customer experiences.",
      "Created more engaging content around craftsmanship, product quality and customer trust.",
      "Improved consistency in the brand's Instagram communication."
    ]
  },
  {
    id: "caregear",
    client: "CAREGEAR",
    title: "BUILDING A BRAND FROM SCRATCH.",
    category: "Branding · Creative Direction",
    description:
      "Worked on establishing Caregear, a medical apparel and scrubs startup, across branding, visual identity, website development, content strategy and initial influencer outreach.",
    longDescription: "",
    tags: [
      "Brand Identity",
      "Logo Design",
      "Creative Direction",
      "Visual Strategy",
      "Content Planning"
    ],
    image: "https://i.ibb.co/8ghpgryJ/layout11111.png",
    challenge:
      "The brand was in its early stages, with a limited initial budget and an existing identity that needed rethinking. There were differences in opinion around the original logo and branding direction, making it important to establish a stronger visual identity without losing sight of the startup's budget and positioning.",
    solution: "",
    solutionPoints: [
      "Worked with the client to reassess the existing branding direction and presented the case for a visual identity refresh.",
      "Developed a new logo, colour palette and overall brand aesthetic.",
      "Created the brand website to establish its initial digital presence.",
      "Planned the initial content strategy and calendar, prioritising brand introduction, product awareness and unique selling points (USPs).",
      "Researched and shortlisted relevant influencers for potential collaborations.",
      "Conducted influencer outreach and negotiated within the available budget.",
      "Successfully secured a collaboration with a creator with approximately 72K followers through budget negotiation."
    ],
    results: [
      "Established a refreshed visual identity and cohesive brand direction.",
      "Developed the brand's initial website and social media content foundation.",
      "Created a structured content roadmap for introducing the brand and its products.",
      "Secured an approximately 72K-follower influencer collaboration within the startup's budget.",
      "Helped establish the initial groundwork for Caregear's digital presence and brand recognition."
    ]
  },
  {
    id: "rainbow-reiki-care",
    client: "RAINBOW REIKI CARE",
    title: "GROWING AN AUDIENCE FROM ZERO.",
    category: "YouTube · Organic Growth",
    description:
      "Contributed to building Rainbow Reiki Care's YouTube presence from scratch, working across content experimentation, thumbnail strategy, language variations and organic audience growth.",
    longDescription: "",
    tags: [
      "YouTube Strategy",
      "Organic Growth",
      "Content Development",
      "Audience Building"
    ],
    image: "https://i.ibb.co/5g2RK6Qt/unnnnnnnnnnsssssd.png",
    challenge:
      "Starting without a defined content strategy, the channel initially relied on varied and experimental content formats. It took nearly two years of experimentation to understand YouTube's dynamics and identify what resonated with its audience. Cleaner, minimal thumbnail designs did not always translate into positive subscriber responses.",
    solution: "",
    solutionPoints: [
      "Experimented with different content formats, thumbnail styles and presentation approaches.",
      "Explored content in multiple languages to understand audience preferences.",
      "Analysed subscriber responses to different visual styles and content packaging.",
      "Identified a stronger audience preference for information-heavy, structured AI-generated thumbnails.",
      "Adapted the visual strategy to align with actual audience behaviour rather than conventional design preferences.",
      "Gradually established a more consistent, audience-led content approach."
    ],
    results: [
      "Grew the YouTube channel from scratch to 10K subscribers.",
      "Identified thumbnail styles and content formats that better resonated with the existing audience.",
      "Developed practical insights into audience behaviour through continuous experimentation.",
      "Established a more consistent direction for organic channel growth."
    ]
  },
  {
    id: "healthcare-website",
    title: "A doc needs a WEBSITE!",
    category: "Creative",
    description: "Designed and developed a professional multi-page website for a fetal medicine specialist, focused on trust, clarity, and patient engagement.",
    longDescription: "Built a complete no-code website using WordPress for a healthcare professional. The project focused on creating a clean, user-friendly structure with clear service pages, blog integration, and strong call-to-actions like WhatsApp chat and appointment booking. Basic on-page SEO including meta tags and page optimization was implemented to improve search visibility.",
    tags: ["WordPress", "UI/UX", "On-Page SEO", "Healthcare"],
    image: "https://i.ibb.co/bMGKvhdd/TTT.jpg",
    results: [
      "Improved user navigation and engagement",
      "Clear conversion flow with CTA buttons",
      "SEO-ready website structure"
    ],
    challenge: "Create a simple, patient-friendly website for fetal healthcare where users may not understand medical terms. The doctor also lacked an individual online presence, and this was my first website project.",
    solution: "To address these challenges, I built a fully functional, website using WordPress, with domain and hosting set up via Hostinger. The website was designed with simplicity and clarity at its core, ensuring that all content was written in easy-to-understand, non-technical language tailored to a patient’s perspective. The structure included essential pages such as About, Services, and Blogs, allowing users to easily navigate and find relevant information. Special attention was given to presenting healthcare services in a way that improved awareness and accessibility for a wider audience. To enhance user engagement and conversions, strong call-to-action elements were integrated, including WhatsApp chat, direct messaging, and a ‘Book Appointment’ feature—making it seamless for patients to connect with the practitioner. Additionally, basic on-page SEO practices such as optimized meta tags, keyword-friendly content, and structured pages were implemented to improve search visibility and help patients discover the services more easily."
  },
  {
    id: "facebook-ads",
    title: "Join my webinar to upgrade your life.",
    category: "Marketing",
    description: "Planned and executed a Facebook Ads campaign for RAIBOW REIKI CARE to drive registrations for a wellness webinar.",
    longDescription: "This project focused on creating a targeted ad campaign for the client offering courses in Reiki and holistic healing. The goal was to attract the right audience, build trust, and convert interest into paid webinar registrations through a structured funnel.",
    tags: ["Facebook Ads", "Lead Generation", "Funnel Strategy", "Wellness Marketing"],
    image: "https://i.ibb.co/VWPcbvKd/REKHI.jpg",
    results: [
      "Increased webinar registrations",
      "Targeted high-intent wellness audience",
      "Improved engagement through focused messaging"
    ],
    challenge: "The client wanted to attract the right audience for a niche wellness webinar and convert them into paid attendees, while standing out in a space built heavily on trust and authenticity.",
    solution: "The campaign started with defining the ideal target audience, including people interested in spirituality, healing, meditation, and wellness practices. Audience segmentation was done based on interests, behaviors, and demographics to ensure highly relevant reach.Ad creatives were designed with calming visuals and trust-building messaging, highlighting the benefits of Reiki, the credibility of the Grandmaster, and the value of attending the webinar. Multiple ad copies were tested to identify what resonated best with the audience. A simple funnel was created: users clicked on the ad and were directed to a landing page with detailed information about the webinar, including benefits, testimonials, and session details. Strong call-to-actions like 'Reserve Your Spot' were placed strategically.To drive conversions, a clear payment step was integrated where users could securely book their seat after registration. Follow-up communication (via WhatsApp or email) was planned to remind users and reduce drop-offs.Performance was monitored and optimized by tracking clicks, engagement, and conversions, ensuring the campaign continuously improved. The overall strategy focused on building trust, educating the audience, and guiding them smoothly from interest to paid participation."
  },
  {
    id: "Local SEO",
    title: "Best FETAL-CARE doc near me.",
    category: "Performance",
    description: "Enhanced the online visibility of a doctor at Rainbow Hospital, Hyderabad using targeted local SEO strategies.",
    longDescription: "Focused on improving local search presence through Google Business Profile optimization, local keyword targeting, and on-page SEO improvements. Tools like Google Search Console, Google Analytics (GA4), and Keyword Planner were used to monitor and refine performance.",
    tags: ["Brand Identity", "Local SEO", "Google Business Profile", "Keyword Research", "Analytics"],
    image: "https://i.ibb.co/C5JqDDcw/Whats-App-Image-2026-03-27-at-01-03-41.jpg",
    results: [
      "Improved local search visibility",
      "Increased appointments",
      "Better keyword targeting for local audience"
    ],
    challenge: "The client had low online visibility and faced strong competition from other doctors in her speciality, making it difficult to attract patients and generate direct appointment inquiries.",
    solution: "The goal was to build a strong personal digital presence and gain a competitive advantage over other doctors. The process began with optimizing the Google Business Profile by adding accurate information, services, categories, and professional images to improve trust and visibility. Local keyword research was conducted to identify high-intent search terms, which were then strategically implemented across the website through optimized meta tags, headings, and content. A well-structured website was developed to support SEO efforts, including clear service pages, informative blogs, and strong call-to-actions like WhatsApp chat and appointment booking.Technical improvements such as mobile optimization, page speed,Meta-tags and indexing were ensured using tools like Google Search Console. Regular updates and engagement on the business profile further boosted visibility.Performance was continuously tracked using Google Analytics (GA4) and Search Console, allowing data-driven improvements. The overall strategy focused on increasing local search rankings, building credibility, and driving more direct patient inquiries and appointments"
  },
  {
    id: "email-funnel",
    title: "You need a SAW MACHINE.",
    category: "Communicative",
    description: "Designed a structured email marketing funnel for Indotech Industries to nurture B2B leads and drive product inquiries.",
    longDescription: "This project focused on building a B2B email funnel for Indotech Industries, a manufacturer of Band Saw Machines. The goal was to convert cold leads into qualified inquiries by educating potential buyers, building trust, and showcasing product value through a structured communication flow.",
    tags: ["Email Marketing", "B2B", "Lead Nurturing", "Copywriting"],
    image: "https://i.ibb.co/jv39sn24/CHAINSAW.jpg",
    results: [
      "Improved lead engagement through structured communication",
      "Clear product awareness for industrial buyers",
      "Stronger inquiry intent from nurtured leads"
    ],
    challenge: "The company needed a way to engage B2B prospects, educate them about complex machinery, and convert initial interest into serious product inquiries across global markets.",
    solution: "A 3-step email funnel was designed to guide potential clients through awareness, consideration, and decision stages. The first email (Welcome Email) introduced Indotech Industries, highlighting its credibility, global presence, and product range. The focus was on building trust and making a strong first impression.The second email (Value Email) educated the audience about the benefits and applications of Band Saw Machines, including performance, durability, and efficiency. This email focused on solving industry problems and positioning the brand as a reliable solution provider.The third email (Conversion Email) encouraged action by showcasing key products, use cases, and a strong call-to-action like 'Request a Quote' or 'Contact Us'. The funnel was designed to be simple, informative, and conversion-focused, ensuring that industrial buyers receive the right information at each stage. Optional integration with tools like Mailchimp allows automation, segmentation, and tracking of open rates and engagement.Overall, the strategy focused on building trust, simplifying complex information, and guiding potential clients toward making high-value business inquiries."
  }
];
