import { createKnowledgeEntry, getKnowledgeEntries } from './models'
import type { KnowledgeBaseDoc } from './models'

interface SeedEntry {
  category: KnowledgeBaseDoc['category']
  question: string
  answer: string
  keywords: string[]
  priority: number
  active: boolean
}

const SEED_DATA: SeedEntry[] = [
  // ═══════════════════════════════════════════════════════════
  // COMPANY
  // ═══════════════════════════════════════════════════════════
  {
    category: 'company',
    question: 'What is NexGenAiTech?',
    answer:
      'NexGenAiTech is a forward-thinking technology company specializing in AI-powered solutions, custom software development, and digital transformation services. We help businesses of all sizes leverage cutting-edge technology to streamline operations, enhance customer experiences, and drive growth. Based in Kushinagar, Uttar Pradesh, India, we serve clients globally with a focus on quality, innovation, and measurable results.',
    keywords: ['nexgenaitech', 'company', 'about', 'overview', 'tech company', 'IT company'],
    priority: 10,
    active: true,
  },
  {
    category: 'company',
    question: 'What does NexGenAiTech do?',
    answer:
      'NexGenAiTech provides end-to-end digital solutions including AI and machine learning development, full-stack web development, mobile app development, SaaS product development, UI/UX design, and custom software engineering. We work with startups, SMEs, and enterprises to build scalable, user-friendly products that solve real business problems. Our approach combines technical expertise with strategic thinking to deliver solutions that create lasting impact.',
    keywords: ['services', 'what we do', 'solutions', 'development', 'digital'],
    priority: 10,
    active: true,
  },
  {
    category: 'company',
    question: 'Where is NexGenAiTech located?',
    answer:
      'NexGenAiTech is headquartered in Kushinagar, Uttar Pradesh, India. Despite being based in a smaller city, we serve clients across India and internationally through our remote-first approach. Our team works with modern collaboration tools to deliver world-class results regardless of geographical boundaries. We believe great talent and innovation can thrive anywhere.',
    keywords: ['location', 'kushinagar', 'UP', 'Uttar Pradesh', 'India', 'office', 'address'],
    priority: 5,
    active: true,
  },
  {
    category: 'company',
    question: 'How many years of experience does NexGenAiTech have?',
    answer:
      'NexGenAiTech brings together a team of experienced professionals with collective expertise spanning multiple years in the software development industry. Our team members have worked on diverse projects ranging from small business websites to enterprise-grade SaaS platforms. We continuously stay updated with the latest technologies and industry best practices to deliver cutting-edge solutions.',
    keywords: ['experience', 'years', 'expertise', 'team experience', 'track record'],
    priority: 5,
    active: true,
  },
  {
    category: 'company',
    question: 'What is the team size at NexGenAiTech?',
    answer:
      'NexGenAiTech has a dedicated team of skilled developers, designers, and project managers. Our team size allows us to provide personalized attention to each project while having the capacity to handle multiple projects simultaneously. We work as a cohesive unit with clearly defined roles, ensuring every project gets the expertise it needs from design to deployment.',
    keywords: ['team size', 'employees', 'developers', 'team', 'staff'],
    priority: 3,
    active: true,
  },

  // ═══════════════════════════════════════════════════════════
  // FOUNDER
  // ═══════════════════════════════════════════════════════════
  {
    category: 'founder',
    question: 'Who is the founder of NexGenAiTech?',
    answer:
      'NexGenAiTech was founded by Jahid Ansari, a passionate technologist and entrepreneur with a vision to make advanced AI and digital solutions accessible to businesses of all sizes. Jahid brings deep technical knowledge in software development, AI/ML, and product strategy, combined with a strong commitment to client success and innovation.',
    keywords: ['founder', 'Jahid Ansari', 'CEO', 'owner', 'who founded'],
    priority: 8,
    active: true,
  },
  {
    category: 'founder',
    question: 'What is Jahid Ansari\'s background?',
    answer:
      'Jahid Ansari has a strong background in software engineering and artificial intelligence, with hands-on experience in building scalable web applications, mobile apps, and AI-powered systems. His expertise spans across full-stack development, machine learning, cloud architecture, and product management. He founded NexGenAiTech with the mission of bridging the technology gap for businesses through affordable, high-quality digital solutions.',
    keywords: ['Jahid Ansari', 'background', 'experience', 'skills', 'qualifications'],
    priority: 5,
    active: true,
  },
  {
    category: 'founder',
    question: 'What is the vision of NexGenAiTech\'s founder?',
    answer:
      'Jahid Ansari envisions NexGenAiTech as a catalyst for digital transformation, especially for businesses in Tier-2 and Tier-3 cities in India. His goal is to demonstrate that world-class technology solutions can be built from anywhere, and that every business deserves access to modern, AI-powered tools. The vision includes expanding NexGenAiTech into a full-service technology hub that empowers startups, SMEs, and enterprises alike.',
    keywords: ['vision', 'mission', 'goal', 'future plans', 'Jahid vision'],
    priority: 5,
    active: true,
  },

  // ═══════════════════════════════════════════════════════════
  // SERVICES
  // ═══════════════════════════════════════════════════════════
  {
    category: 'services',
    question: 'What AI and Machine Learning services does NexGenAiTech offer?',
    answer:
      'NexGenAiTech offers comprehensive AI/ML services including custom AI model development, natural language processing (NLP), computer vision, predictive analytics, chatbot development, recommendation systems, and AI integration into existing applications. We work with TensorFlow, PyTorch, OpenAI APIs, and other cutting-edge frameworks to build intelligent solutions that automate workflows, extract insights from data, and enhance decision-making for businesses.',
    keywords: ['AI', 'ML', 'machine learning', 'artificial intelligence', 'NLP', 'computer vision', 'AI development'],
    priority: 8,
    active: true,
  },
  {
    category: 'services',
    question: 'What full-stack web development services are available?',
    answer:
      'NexGenAiTech provides complete full-stack web development services using modern technologies like React, Next.js, Node.js, TypeScript, and Python. Our services include responsive website development, progressive web apps (PWAs), e-commerce platforms, content management systems, REST/GraphQL API development, and cloud deployment. We build fast, secure, and SEO-optimized web applications that deliver excellent user experiences across all devices.',
    keywords: ['web development', 'full-stack', 'React', 'Next.js', 'Node.js', 'website', 'web app'],
    priority: 8,
    active: true,
  },
  {
    category: 'services',
    question: 'Does NexGenAiTech develop mobile applications?',
    answer:
      'Yes, NexGenAiTech builds high-quality mobile applications for both iOS and Android platforms. We use cross-platform frameworks like React Native and Flutter to deliver native-like performance with a single codebase, reducing development time and cost. Our mobile app services include UI/UX design, API integration, push notifications, offline support, app store deployment, and ongoing maintenance. We also develop Progressive Web Apps (PWAs) for businesses that want mobile-like experiences without app store distribution.',
    keywords: ['mobile app', 'iOS', 'Android', 'React Native', 'Flutter', 'mobile development'],
    priority: 8,
    active: true,
  },
  {
    category: 'services',
    question: 'What SaaS development services does NexGenAiTech provide?',
    answer:
      'NexGenAiTech specializes in building Software-as-a-Service (SaaS) products from concept to launch. Our SaaS development services include multi-tenant architecture design, subscription management, payment integration (Stripe, Razorpay), user authentication and role-based access, admin dashboards, analytics and reporting, API development, and scalable cloud infrastructure. We help startups and enterprises launch, scale, and monetize their SaaS products effectively.',
    keywords: ['SaaS', 'software as a service', 'subscription', 'multi-tenant', 'SaaS development'],
    priority: 8,
    active: true,
  },
  {
    category: 'services',
    question: 'What UI/UX design services are offered?',
    answer:
      'NexGenAiTech provides professional UI/UX design services that focus on creating intuitive, visually appealing, and conversion-optimized digital experiences. Our design process includes user research, wireframing, prototyping, interactive mockups, design systems, responsive layouts, and usability testing. We use tools like Figma and Adobe XD, and follow modern design principles to ensure our designs are both beautiful and functional across all platforms.',
    keywords: ['UI/UX', 'design', 'user interface', 'user experience', 'Figma', 'wireframe', 'prototype'],
    priority: 7,
    active: true,
  },
  {
    category: 'services',
    question: 'What custom software development services are available?',
    answer:
      'NexGenAiTech builds custom software solutions tailored to specific business needs. This includes enterprise applications, CRM systems, ERP solutions, inventory management systems, booking platforms, learning management systems, and specialized business tools. We handle the entire development lifecycle from requirements analysis and architecture design to development, testing, deployment, and ongoing support. Every solution is built with scalability, security, and maintainability in mind.',
    keywords: ['custom software', 'bespoke', 'enterprise', 'ERP', 'CRM', 'tailored solutions'],
    priority: 7,
    active: true,
  },

  // ═══════════════════════════════════════════════════════════
  // TECHNOLOGIES
  // ═══════════════════════════════════════════════════════════
  {
    category: 'technologies',
    question: 'What frontend technologies does NexGenAiTech use?',
    answer:
      'NexGenAiTech primarily uses React.js and Next.js for frontend development, complemented by TypeScript for type safety. We also work with Vue.js, Tailwind CSS for styling, Framer Motion for animations, and various UI libraries like shadcn/ui. Our frontend stack ensures fast-loading, responsive, and SEO-friendly interfaces with excellent developer experience and maintainability.',
    keywords: ['React', 'Next.js', 'TypeScript', 'frontend', 'Tailwind CSS', 'Vue.js', 'UI'],
    priority: 6,
    active: true,
  },
  {
    category: 'technologies',
    question: 'What backend technologies does NexGenAiTech use?',
    answer:
      'For backend development, NexGenAiTech uses Node.js with Express/Fastify, Python with Django/FastAPI, and serverless architectures. We work with PostgreSQL, MongoDB, and SQLite for databases, and deploy on cloud platforms like AWS, Vercel, and Railway. Our backend solutions include RESTful APIs, GraphQL endpoints, WebSocket real-time communication, and microservice architectures.',
    keywords: ['backend', 'Node.js', 'Python', 'Express', 'Django', 'API', 'database', 'PostgreSQL', 'MongoDB'],
    priority: 6,
    active: true,
  },
  {
    category: 'technologies',
    question: 'What AI/ML technologies and frameworks are used?',
    answer:
      'NexGenAiTech works with TensorFlow, PyTorch, scikit-learn for model development, and OpenAI APIs (GPT, DALL-E), Hugging Face for NLP tasks. We use LangChain for AI application development, Pinecone for vector databases, and various pre-trained models for computer vision and text processing. Our AI solutions include custom model training, fine-tuning, prompt engineering, and production deployment with monitoring.',
    keywords: ['TensorFlow', 'PyTorch', 'OpenAI', 'GPT', 'LangChain', 'machine learning', 'AI frameworks'],
    priority: 6,
    active: true,
  },
  {
    category: 'technologies',
    question: 'What mobile development technologies are used?',
    answer:
      'NexGenAiTech builds mobile applications using React Native for cross-platform development and Flutter as an alternative framework. For native development when required, we use Swift for iOS and Kotlin for Android. We also build Progressive Web Apps (PWAs) using Next.js with service workers and offline capabilities. Our mobile solutions include push notifications, biometric authentication, camera integration, and real-time features.',
    keywords: ['React Native', 'Flutter', 'mobile', 'iOS', 'Android', 'Swift', 'Kotlin', 'PWA'],
    priority: 5,
    active: true,
  },
  {
    category: 'technologies',
    question: 'What DevOps and deployment tools are used?',
    answer:
      'NexGenAiTech uses modern DevOps practices with Docker for containerization, GitHub Actions for CI/CD pipelines, and Vercel/Railway/AWS for cloud deployment. We implement automated testing, staging environments, monitoring with tools like Sentry, and log management. Our deployment strategy ensures zero-downtime releases, automatic scaling, and high availability for all production applications.',
    keywords: ['DevOps', 'Docker', 'CI/CD', 'deployment', 'Vercel', 'AWS', 'cloud', 'GitHub Actions'],
    priority: 4,
    active: true,
  },

  // ═══════════════════════════════════════════════════════════
  // PRICING
  // ═══════════════════════════════════════════════════════════
  {
    category: 'pricing',
    question: 'What are the pricing packages for website development?',
    answer:
      'NexGenAiTech offers website development starting from ₹2,999 for a basic starter website. Our standard business website with custom design starts at ₹9,999, and e-commerce platforms begin at ₹19,999. Each package includes responsive design, SEO optimization, basic on-page SEO, contact form integration, and mobile-friendly layouts. Custom enterprise solutions are quoted based on specific requirements and complexity.',
    keywords: ['pricing', 'website cost', 'starter website', '₹2999', 'packages', 'rates', 'charges'],
    priority: 9,
    active: true,
  },
  {
    category: 'pricing',
    question: 'How does NexGenAiTech determine project pricing?',
    answer:
      'Our pricing is determined based on several factors including project complexity, number of features required, technology stack, design customization level, timeline, and ongoing support needs. We provide detailed project proposals with transparent pricing breakdowns. We believe in fair pricing that reflects the value delivered, and we always discuss budget upfront to ensure our solutions align with client expectations. We offer flexible payment plans including milestone-based payments.',
    keywords: ['pricing factors', 'cost factors', 'how much', 'budget', 'quotation', 'estimate'],
    priority: 7,
    active: true,
  },
  {
    category: 'pricing',
    question: 'Does NexGenAiTech offer custom quotes?',
    answer:
      'Yes, NexGenAiTech provides free, no-obligation custom quotes for all projects. Simply share your requirements through our contact form, WhatsApp, or by scheduling a free consultation. We analyze your needs, suggest the best technical approach, and provide a detailed proposal with timeline and cost breakdown. Our quotes are transparent with no hidden charges, and we accommodate revisions to ensure the scope matches your budget.',
    keywords: ['custom quote', 'free quote', 'proposal', 'estimate', 'consultation'],
    priority: 7,
    active: true,
  },
  {
    category: 'pricing',
    question: 'What payment methods and plans are available?',
    answer:
      'NexGenAiTech accepts payments via bank transfer (NEFT/IMPS), UPI, and international payments through PayPal or wire transfer. We typically follow a milestone-based payment structure: 30-40% upfront, 30% at mid-project, and the remaining 30-40% upon completion. For larger projects, we can create custom payment schedules. We also offer monthly retainer plans for ongoing development and maintenance work.',
    keywords: ['payment', 'payment methods', 'UPI', 'bank transfer', 'milestone', 'installment'],
    priority: 5,
    active: true,
  },

  // ═══════════════════════════════════════════════════════════
  // FAQs
  // ═══════════════════════════════════════════════════════════
  {
    category: 'faqs',
    question: 'How long does it take to build a website?',
    answer:
      'A basic starter website can be completed in 3-5 business days. Standard business websites with custom designs typically take 1-3 weeks. E-commerce platforms and custom web applications may take 4-8 weeks depending on complexity. We always provide a detailed timeline in our project proposal and keep clients updated on progress throughout the development process.',
    keywords: ['timeline', 'duration', 'how long', 'turnaround', 'delivery time', 'deadline'],
    priority: 8,
    active: true,
  },
  {
    category: 'faqs',
    question: 'Do you provide post-launch support and maintenance?',
    answer:
      'Yes, NexGenAiTech provides post-launch support and maintenance services. All our projects include a complimentary support period after launch for bug fixes and minor adjustments. We also offer ongoing maintenance packages that include security updates, performance monitoring, content updates, feature additions, and technical support. Our maintenance plans are flexible and can be tailored to your specific needs.',
    keywords: ['support', 'maintenance', 'post-launch', 'after delivery', 'warranty', 'updates'],
    priority: 7,
    active: true,
  },
  {
    category: 'faqs',
    question: 'Can NexGenAiTech work with existing codebases or legacy systems?',
    answer:
      'Absolutely. NexGenAiTech has experience working with existing codebases, legacy system modernization, and technology migration projects. We analyze the current system, identify areas for improvement, and create a phased modernization plan. Whether you need to migrate from an old framework to a modern stack, integrate new features into existing systems, or refactor code for better performance, our team can handle it efficiently.',
    keywords: ['existing code', 'legacy', 'migration', 'refactoring', 'codebase', 'modernization'],
    priority: 6,
    active: true,
  },
  {
    category: 'faqs',
    question: 'Do you sign NDAs and service agreements?',
    answer:
      'Yes, NexGenAiTech respects client confidentiality and is happy to sign Non-Disclosure Agreements (NDAs) before project discussions begin. We also provide formal service agreements that clearly define project scope, deliverables, timelines, payment terms, intellectual property rights, and support responsibilities. Our agreements are designed to protect both parties and ensure a transparent, professional working relationship.',
    keywords: ['NDA', 'confidentiality', 'agreement', 'contract', 'legal', 'service agreement'],
    priority: 5,
    active: true,
  },
  {
    category: 'faqs',
    question: 'Who owns the source code after project completion?',
    answer:
      'Upon full payment, the client receives complete ownership of all source code, design assets, and documentation created for their project. We provide the codebase through a Git repository or compressed archive, along with deployment instructions and any necessary credentials. There are no licensing fees or vendor lock-in. You are free to modify, extend, or migrate the project with any developer of your choice.',
    keywords: ['source code', 'ownership', 'IP', 'intellectual property', 'code ownership', 'rights'],
    priority: 7,
    active: true,
  },
  {
    category: 'faqs',
    question: 'Does NexGenAiTech work with international clients?',
    answer:
      'Yes, NexGenAiTech works with clients globally. Our remote-first approach allows us to collaborate effectively across time zones. We use modern communication tools like Slack, Zoom, and Google Meet for meetings, and project management tools like Trello or Jira for tracking progress. We are comfortable working in English and can adapt to different communication styles and work cultures.',
    keywords: ['international', 'global', 'overseas', 'remote', 'abroad', 'foreign clients'],
    priority: 5,
    active: true,
  },

  // ═══════════════════════════════════════════════════════════
  // PORTFOLIO
  // ═══════════════════════════════════════════════════════════
  {
    category: 'portfolio',
    question: 'Can I see examples of NexGenAiTech\'s previous work?',
    answer:
      'Yes, you can view our portfolio on the NexGenAiTech website. We showcase a variety of projects including AI-powered platforms, e-commerce websites, SaaS products, mobile applications, and custom business solutions. Each portfolio entry includes a description of the project, technologies used, and the challenges we solved. We can also share case studies and demos during our consultation calls for relevant projects.',
    keywords: ['portfolio', 'examples', 'case study', 'previous work', 'projects', 'showcase', 'demo'],
    priority: 6,
    active: true,
  },
  {
    category: 'portfolio',
    question: 'What types of projects has NexGenAiTech completed?',
    answer:
      'NexGenAiTech has completed projects across various domains including AI chatbot platforms, school management systems (ERP), e-commerce marketplaces, healthcare management tools, NGO fundraising platforms, real estate portals, coaching center management systems, startup MVPs, SaaS dashboards, and business websites. Our experience spans multiple industries and technology stacks, giving us the versatility to tackle diverse project requirements.',
    keywords: ['projects', 'types', 'domains', 'industry projects', 'work done', 'completed projects'],
    priority: 5,
    active: true,
  },
  {
    category: 'portfolio',
    question: 'Do you have client testimonials?',
    answer:
      'Yes, NexGenAiTech has received positive feedback from clients across various industries. Our clients appreciate our technical expertise, timely delivery, responsive communication, and attention to detail. Testimonials and client reviews are available on our website and can be shared during consultations. We are also happy to provide references from past clients upon request, so you can hear directly about the experience of working with us.',
    keywords: ['testimonials', 'reviews', 'client feedback', 'references', 'ratings'],
    priority: 4,
    active: true,
  },

  // ═══════════════════════════════════════════════════════════
  // OFFERS
  // ═══════════════════════════════════════════════════════════
  {
    category: 'offers',
    question: 'What current offers or packages are available?',
    answer:
      'NexGenAiTech regularly offers special packages including a Starter Website Package at ₹2,999 (5-page responsive website with SEO), a Business Growth Package at ₹9,999 (custom design website with contact forms and analytics), and an E-Commerce Launch Package at ₹19,999 (online store with payment integration). We also offer seasonal discounts and combo deals. Contact us for the latest offers and let us know your requirements for a customized package.',
    keywords: ['offers', 'packages', 'deals', 'discounts', 'special offers', 'combo'],
    priority: 8,
    active: true,
  },
  {
    category: 'offers',
    question: 'Is there a free consultation available?',
    answer:
      'Yes, NexGenAiTech offers a completely free 30-minute consultation where we discuss your project requirements, suggest the best technical approach, and provide initial cost estimates. There is no obligation to proceed. You can schedule a consultation through our website, WhatsApp, or by directly contacting us. This is a great opportunity to get expert advice and understand how we can help bring your ideas to life.',
    keywords: ['free consultation', 'free meeting', 'no obligation', 'consult', 'advice', 'free'],
    priority: 9,
    active: true,
  },
  {
    category: 'offers',
    question: 'Do you offer discounts for startups or NGOs?',
    answer:
      'Yes, NexGenAiTech supports the startup and nonprofit ecosystem by offering special discounted rates. Startups can benefit from our MVP development packages designed to minimize initial investment while maximizing product quality. NGOs and social impact organizations receive preferential pricing on website development, donor management systems, and volunteer management platforms. Contact us with details about your organization to discuss customized pricing.',
    keywords: ['startup discount', 'NGO discount', 'nonprofit', 'social impact', 'special pricing', 'reduced rates'],
    priority: 7,
    active: true,
  },

  // ═══════════════════════════════════════════════════════════
  // CONSULTATION
  // ═══════════════════════════════════════════════════════════
  {
    category: 'consultation',
    question: 'How does the free consultation work?',
    answer:
      'The free consultation is a 30-minute session where we understand your business needs, discuss your project idea, and provide expert recommendations. You can schedule it through our website form, WhatsApp, or email. Before the call, we review any materials you share. During the call, we discuss your goals, suggest suitable technologies, outline a rough project plan, and share initial cost estimates. After the call, we send a detailed proposal if you decide to proceed.',
    keywords: ['consultation', 'free call', 'meeting', 'how it works', 'schedule', 'book'],
    priority: 9,
    active: true,
  },
  {
    category: 'consultation',
    question: 'What should I prepare for the consultation?',
    answer:
      'To make the most of your consultation, prepare a brief description of your project or business problem, any specific features or functionality you need, your budget range (if known), preferred timeline, examples of similar products or websites you like, and any technical constraints or preferences. Don\'t worry if you don\'t have all the answers — our team will guide you through the process and help clarify your requirements.',
    keywords: ['prepare', 'consultation preparation', 'what to bring', 'requirements', 'brief'],
    priority: 5,
    active: true,
  },
  {
    category: 'consultation',
    question: 'What happens after the consultation?',
    answer:
      'After the free consultation, if you decide to move forward, we prepare a detailed project proposal that includes scope of work, technology recommendations, project timeline with milestones, cost breakdown, payment terms, and deliverables. You can review and request revisions to the proposal. Once agreed upon, we begin the project with a kickoff meeting and regular progress updates throughout the development process.',
    keywords: ['after consultation', 'next steps', 'proposal', 'kickoff', 'project start', 'onboarding'],
    priority: 6,
    active: true,
  },

  // ═══════════════════════════════════════════════════════════
  // CONTACT
  // ═══════════════════════════════════════════════════════════
  {
    category: 'contact',
    question: 'How can I contact NexGenAiTech?',
    answer:
      'You can reach NexGenAiTech through multiple channels: WhatsApp for instant messaging and quick responses, email for detailed inquiries and proposals, our website contact form for general inquiries, or phone for urgent matters. We typically respond within 1-2 hours during business hours and within 12 hours for after-hours messages. For project discussions, we recommend scheduling a free consultation through our website.',
    keywords: ['contact', 'reach', 'WhatsApp', 'email', 'phone', 'get in touch', 'connect'],
    priority: 9,
    active: true,
  },
  {
    category: 'contact',
    question: 'What are NexGenAiTech\'s business hours?',
    answer:
      'NexGenAiTech operates Monday through Saturday, 10:00 AM to 7:00 PM IST (Indian Standard Time). We also monitor messages outside business hours and respond as soon as possible. For international clients, we can adjust our availability to accommodate different time zones. Urgent issues can be reported through our support channel for faster response.',
    keywords: ['business hours', 'working hours', 'availability', 'time zone', 'IST', 'office hours'],
    priority: 5,
    active: true,
  },
  {
    category: 'contact',
    question: 'What is the fastest way to get a response from NexGenAiTech?',
    answer:
      'WhatsApp is the fastest way to reach us — you\'ll typically get a response within 1 hour during business hours. You can also use our website\'s AI chat assistant for instant answers to common questions. For detailed project discussions, scheduling a free consultation through our website ensures dedicated time with our team. Email inquiries are usually responded to within 4-6 business hours.',
    keywords: ['fast response', 'quick reply', 'WhatsApp', 'instant', 'response time', 'quickest way'],
    priority: 7,
    active: true,
  },

  // ═══════════════════════════════════════════════════════════
  // INDUSTRIES
  // ═══════════════════════════════════════════════════════════
  {
    category: 'industries',
    question: 'Does NexGenAiTech work with healthcare organizations?',
    answer:
      'Yes, NexGenAiTech provides technology solutions for the healthcare industry including hospital management systems, telemedicine platforms, patient portals, appointment booking systems, pharmacy management tools, and electronic health record (EHR) systems. We understand the importance of data security and compliance in healthcare, and build solutions that are HIPAA-conscious with proper encryption and access controls.',
    keywords: ['healthcare', 'hospital', 'medical', 'telemedicine', 'EHR', 'patient'],
    priority: 6,
    active: true,
  },
  {
    category: 'industries',
    question: 'Does NexGenAiTech build solutions for educational institutions?',
    answer:
      'NexGenAiTech specializes in building comprehensive education technology solutions including school ERP systems, learning management systems (LMS), online examination platforms, student information systems, attendance management, fee management portals, and digital classroom tools. We have experience working with schools, coaching centers, and educational organizations to digitize their operations and enhance the learning experience.',
    keywords: ['education', 'school', 'EdTech', 'LMS', 'coaching', 'learning', 'ERP'],
    priority: 7,
    active: true,
  },
  {
    category: 'industries',
    question: 'Can NexGenAiTech help fintech companies?',
    answer:
      'NexGenAiTech develops solutions for fintech companies including payment integration platforms, financial dashboards, lending management systems, budgeting apps, investment tracking tools, and banking API integrations. We prioritize security, compliance, and performance in all financial technology projects, implementing proper encryption, audit trails, and secure authentication mechanisms.',
    keywords: ['fintech', 'finance', 'banking', 'payment', 'financial', 'lending', 'investment'],
    priority: 6,
    active: true,
  },
  {
    category: 'industries',
    question: 'Does NexGenAiTech work with e-commerce businesses?',
    answer:
      'Yes, NexGenAiTech builds e-commerce solutions ranging from simple online stores to complex multi-vendor marketplaces. Our e-commerce services include custom storefront development, Shopify customization, payment gateway integration (Razorpay, Stripe, PayPal), inventory management systems, order tracking, logistics integration, and analytics dashboards. We optimize for conversion rates and mobile-first shopping experiences.',
    keywords: ['e-commerce', 'ecommerce', 'online store', 'marketplace', 'shopping', 'retail'],
    priority: 7,
    active: true,
  },
  {
    category: 'industries',
    question: 'Does NexGenAiTech provide solutions for logistics companies?',
    answer:
      'NexGenAiTech offers technology solutions for the logistics industry including fleet management systems, real-time tracking platforms, route optimization tools, warehouse management software, delivery management apps, and supply chain visibility dashboards. We integrate with mapping APIs, GPS tracking, and IoT sensors to provide end-to-end logistics technology solutions.',
    keywords: ['logistics', 'delivery', 'fleet', 'tracking', 'supply chain', 'warehouse', 'shipping'],
    priority: 5,
    active: true,
  },
  {
    category: 'industries',
    question: 'Can NexGenAiTech build solutions for real estate?',
    answer:
      'Yes, NexGenAiTech develops real estate technology solutions including property listing platforms, CRM for real estate agents, virtual tour integrations, booking and scheduling systems, property management tools, and real estate analytics dashboards. We help real estate businesses establish a strong digital presence and streamline their operations through custom technology solutions.',
    keywords: ['real estate', 'property', 'housing', 'broker', 'agent', 'listing', 'propTech'],
    priority: 5,
    active: true,
  },
  {
    category: 'industries',
    question: 'Does NexGenAiTech work with startups?',
    answer:
      'NexGenAiTech is startup-friendly and has extensive experience helping startups build MVPs, landing pages, pitch deck websites, SaaS products, and mobile apps. We understand the startup mindset — speed, budget efficiency, and iterative development. We offer special pricing for early-stage startups and can work with lean budgets to deliver maximum value. Our team also provides strategic technical guidance to help startups make the right technology choices early on.',
    keywords: ['startup', 'MVP', 'early-stage', 'entrepreneur', 'lean', 'launch', 'minimum viable product'],
    priority: 8,
    active: true,
  },
  {
    category: 'industries',
    question: 'Can NexGenAiTech help NGOs and non-profit organizations?',
    answer:
      'Absolutely. NexGenAiTech is committed to supporting non-profit organizations with technology solutions including donor management systems, volunteer management platforms, project tracking dashboards, fundraising websites, impact measurement tools, and FCRA compliance management systems. We offer discounted pricing for NGOs and can help organizations leverage technology to maximize their social impact and operational efficiency.',
    keywords: ['NGO', 'nonprofit', 'non-profit', 'charity', 'social impact', 'donor', 'volunteer'],
    priority: 7,
    active: true,
  },
]

export async function seedKnowledgeBase(): Promise<number> {
  try {
    // Check if collection already has entries
    const existing = await getKnowledgeEntries({})
    if (existing.length > 0) {
      console.log(`[Seed] Knowledge base already has ${existing.length} entries, skipping.`)
      return existing.length
    }

    // Insert all seed entries
    let count = 0
    for (const entry of SEED_DATA) {
      await createKnowledgeEntry({
        category: entry.category,
        question: entry.question,
        answer: entry.answer,
        keywords: entry.keywords,
        priority: entry.priority,
        active: entry.active,
      })
      count++
    }

    console.log(`[Seed] Successfully inserted ${count} knowledge base entries.`)
    return count
  } catch (error) {
    console.error('[Seed] Failed to seed knowledge base:', error)
    return 0
  }
}
