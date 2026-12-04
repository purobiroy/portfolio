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
      "Making nutrition products and their benefits easier to understand while creating engaging content that could attract the right audience and generate enquiries.",
    solution: "",
    solutionPoints: [
      "Planned content and campaign ideas in collaboration with the brand owners.",
      "Scripted and copywrote video shoots, including content featuring Tiger Shroff.",
      "Developed short-form video concepts for new flavour launches and product promotions.",
      "Contributed to creative planning, shoot execution and campaign development."
    ],
    results: [
      "Campaigns contributed to increased enquiries and lead generation.",
      "Campaign performance reached up to ₹3 lakh in a single day.",
      "Developed engaging product-focused content and celebrity-led campaign creatives."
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
      "Building stronger brand visibility and recognition in the competitive premium footwear space while maintaining a consistent brand identity.",
    solution: "",
    solutionPoints: [
      "Developed content ideas aligned with the brand's premium positioning.",
      "Focused on engaging, shareable and visually appealing creatives.",
      "Contributed to content calendars and Instagram campaign planning.",
      "Worked on audience engagement and brand communication."
    ],
    results: [
      "Instagram following grew from approximately 57K to 64.7K in three months.",
      "Strengthened the brand's digital presence and audience reach.",
      "Established more consistent and recognisable content communication."
    ]
  },
  {
    id: "caregear",
    client: "CAREGEAR",
    title: "BUILDING A BRAND FROM SCRATCH.",
    category: "Branding · Creative Direction",
    description:
      "Worked on end-to-end startup branding for a medical apparel and scrubs brand, shaping its visual identity, creative direction and digital presence.",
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
      "Establishing a distinct brand identity for a new medical apparel business and creating a consistent visual language that could translate across digital platforms.",
    solution: "",
    solutionPoints: [
      "Developed the brand logo and visual identity.",
      "Defined the overall aesthetic and visual communication.",
      "Planned creative direction for videos and social media content.",
      "Worked on content calendars and brand presentation."
    ],
    results: [
      "Established a cohesive visual identity from the ground up.",
      "Developed a consistent creative direction across brand touchpoints.",
      "Created a foundation for the brand's digital communication and content."
    ]
  },
  {
    id: "rainbow-reiki-care",
    client: "RAINBOW REIKI CARE",
    title: "GROWING AN AUDIENCE FROM ZERO.",
    category: "YouTube · Organic Growth",
    description:
      "Contributed to building Rainbow Reiki Care's YouTube presence from scratch, supporting its content development and organic audience growth.",
    longDescription: "",
    tags: [
      "YouTube Strategy",
      "Organic Growth",
      "Content Development",
      "Audience Building"
    ],
    image: "https://i.ibb.co/5g2RK6Qt/unnnnnnnnnnsssssd.png",
    challenge:
      "Building an audience and establishing a digital presence for a brand starting without an existing YouTube community.",
    solution: "",
    solutionPoints: [
      "Contributed to content planning and development.",
      "Supported the channel's organic growth initiatives.",
      "Focused on building consistent content and audience reach."
    ],
    results: [
      "Grew the YouTube channel from zero to 10K subscribers.",
      "Established an organic audience for the brand.",
      "Built a foundation for continued channel growth."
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
