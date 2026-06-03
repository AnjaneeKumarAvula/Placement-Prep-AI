export type HRQuestion = {
  id: string;          // unique, e.g. "sw_dev_1", "frontend_1"
  question: string;
  sampleAnswer: string; // 2-5 sentences, realistic, professional
};

export type HRCategory = {
  id: string;            // kebab-case, e.g. "software-developer"
  title: string;
  icon: string;          // single lucide icon name, e.g. "Code2"
  description: string;   // one sentence
  questions: HRQuestion[];
};

export const hrPart1: HRCategory[] = [
  {
    id: "software-developer",
    title: "Software Developer",
    icon: "Code2",
    description: "General software engineering HR questions focusing on problem-solving, teamwork, and career growth.",
    questions: [
      {
        id: "sw_dev_1",
        question: "Why do you want to be a software developer?",
        sampleAnswer: "I have always been fascinated by how technology can solve complex real-world problems. Software development allows me to combine my creativity with logical thinking to build tools that make life easier for people. The constant evolution of the field also satisfies my desire for continuous learning and personal growth."
      },
      {
        id: "sw_dev_2",
        question: "Describe a time you had to work with a difficult team member. How did you handle it?",
        sampleAnswer: "In a previous project, I worked with someone who had a very different communication style, which led to initial friction. I decided to have a one-on-one conversation to understand their perspective and establish clear expectations for our collaboration. By focusing on our common goal and maintaining a professional attitude, we were able to complete the project successfully."
      },
      {
        id: "sw_dev_3",
        question: "How do you handle tight deadlines and high-pressure situations?",
        sampleAnswer: "When faced with tight deadlines, I start by prioritizing tasks based on their impact and urgency. I break down large tasks into smaller, manageable chunks and communicate transparently with stakeholders about my progress. Staying organized and maintaining a calm focus helps me deliver quality work even under pressure."
      },
      {
        id: "sw_dev_4",
        question: "Tell me about a time you failed and what you learned from it.",
        sampleAnswer: "During a college project, I underestimated the time needed for testing, which resulted in a last-minute rush. This experience taught me the importance of thorough planning and allocating sufficient time for every phase of the development lifecycle. Since then, I always include a buffer for testing and unforeseen challenges in my project timelines."
      },
      {
        id: "sw_dev_5",
        question: "Where do you see yourself in five years?",
        sampleAnswer: "In five years, I see myself as a senior developer or a technical lead, contributing to large-scale architectural decisions. I want to have mastered several modern technologies and also mentored junior developers to help them grow. Ultimately, I aim to be a key contributor to innovative projects that have a significant positive impact."
      },
      {
        id: "sw_dev_6",
        question: "What are your greatest strengths as a developer?",
        sampleAnswer: "My greatest strengths are my strong analytical problem-solving skills and my ability to learn new technologies quickly. I also take great pride in writing clean, maintainable code and collaborating effectively with cross-functional teams. I believe my adaptability allows me to thrive in fast-paced environments."
      },
      {
        id: "sw_dev_7",
        question: "What is your biggest weakness, and how are you working on it?",
        sampleAnswer: "Sometimes I tend to get too caught up in the details of a project, which can slow down my initial progress. To manage this, I've started setting strict time limits for specific tasks and focusing on delivering a minimum viable product first. I then iterate and refine the details once the core functionality is solid."
      },
      {
        id: "sw_dev_8",
        question: "How do you stay updated with the latest trends in software development?",
        sampleAnswer: "I regularly follow tech blogs, listen to industry podcasts, and participate in online developer communities like Stack Overflow and GitHub. I also enjoy taking online courses on platforms like Coursera or Udemy to learn new languages and frameworks. Experimenting with side projects is another way I keep my skills sharp."
      },
      {
        id: "sw_dev_9",
        question: "Tell me about a time you took ownership of a project or a task.",
        sampleAnswer: "In my last internship, I noticed that our automated testing suite was outdated and slow. I took the initiative to research newer testing frameworks and proposed a plan to migrate our tests. After getting approval, I led the migration process, which eventually reduced our CI/CD pipeline time by 30%."
      },
      {
        id: "sw_dev_10",
        question: "How do you handle constructive criticism or negative feedback?",
        sampleAnswer: "I view constructive criticism as an essential tool for professional growth and improvement. When I receive feedback, I listen carefully without getting defensive and ask clarifying questions to fully understand the points raised. I then create an action plan to address the feedback and regularly check in to ensure I'm making progress."
      },
      {
        id: "sw_dev_11",
        question: "What motivates you to do your best work every day?",
        sampleAnswer: "The opportunity to solve challenging problems and see the tangible impact of my work on users is my primary motivator. I also find great satisfaction in the process of continuous improvement and the collaborative nature of software development. Knowing that my contributions help the team reach its goals keeps me driven."
      },
      {
        id: "sw_dev_12",
        question: "How do you approach learning a new technology or programming language?",
        sampleAnswer: "I usually start by reading the official documentation and following a few basic tutorials to get a feel for the syntax and core concepts. Once I have the basics down, I build a small project to apply what I've learned in a practical context. I also find that reading existing codebases in that language helps me understand best practices."
      },
      {
        id: "sw_dev_13",
        question: "Describe a situation where you had to explain a technical concept to a non-technical person.",
        sampleAnswer: "During a client meeting, I had to explain why a certain feature would take longer than expected due to database migration issues. Instead of using technical jargon, I used the analogy of moving house and needing to reorganize the furniture before the new residents could move in. This helped the client understand the complexity and the necessity of the delay."
      },
      {
        id: "sw_dev_14",
        question: "How do you ensure the quality of the code you write?",
        sampleAnswer: "I follow industry best practices like writing clean, modular code and adhering to SOLID principles. I also write comprehensive unit tests and perform thorough self-reviews before submitting my code for peer review. Utilizing linting tools and following the team's coding standards are also integral parts of my workflow."
      },
      {
        id: "sw_dev_15",
        question: "What kind of work environment do you thrive in?",
        sampleAnswer: "I thrive in collaborative, open-minded environments where team members are encouraged to share ideas and learn from each other. I also appreciate a culture that values innovation, transparency, and a healthy work-life balance. Having clear goals and the autonomy to solve problems creatively is also very important to me."
      },
      {
        id: "sw_dev_16",
        question: "How do you prioritize your tasks when you have multiple competing priorities?",
        sampleAnswer: "I use tools like Jira or Trello to track my tasks and assign priority levels based on business value and deadlines. I also regularly communicate with my manager to ensure my priorities are aligned with the team's objectives. When conflicts arise, I'm not afraid to ask for guidance on which task should take precedence."
      },
      {
        id: "sw_dev_17",
        question: "Tell me about a time you went above and beyond for a project.",
        sampleAnswer: "While working on a critical bug fix, I realized that the underlying issue was a flaw in our architectural design. Instead of just patching the bug, I spent extra time developing a more robust solution that prevented a whole class of similar bugs. I also documented the change thoroughly to help the rest of the team understand the new approach."
      },
      {
        id: "sw_dev_18",
        question: "How do you handle disagreements with your manager regarding technical decisions?",
        sampleAnswer: "I believe in having open and respectful discussions. I would present my arguments based on technical merits, potential risks, and long-term benefits. If my manager still disagrees, I would listen to their reasoning to understand their perspective. Ultimately, I would respect their final decision and work towards making it a success."
      },
      {
        id: "sw_dev_19",
        question: "What is your philosophy on documentation in software development?",
        sampleAnswer: "I believe documentation is crucial for the long-term maintainability and scalability of any software project. Code should be self-documenting as much as possible, but clear comments for complex logic and well-maintained README files are essential. Good documentation saves time for everyone and facilitates smoother onboarding for new team members."
      },
      {
        id: "sw_dev_20",
        question: "Why should we hire you for this Software Developer position?",
        sampleAnswer: "I bring a strong technical foundation combined with a proactive problem-solving mindset and excellent communication skills. I am a quick learner who is deeply passionate about technology and committed to delivering high-quality results. My ability to collaborate effectively in a team and my drive for continuous improvement make me a great fit for your company."
      }
    ]
  },
  {
    id: "frontend-developer",
    title: "Frontend Developer",
    icon: "Monitor",
    description: "Frontend-focused HR questions covering user experience, design collaboration, and modern web technologies.",
    questions: [
      {
        id: "frontend_1",
        question: "What draws you specifically to frontend development?",
        sampleAnswer: "I love the intersection of technology and design. Frontend development allows me to see the immediate impact of my work on the user experience. It's incredibly satisfying to build intuitive, visually appealing interfaces that make complex applications easy for people to navigate and use."
      },
      {
        id: "frontend_2",
        question: "How do you approach a situation where a designer's vision is technically challenging to implement?",
        sampleAnswer: "I start by having a collaborative discussion with the designer to understand the core intent behind the design. I then propose alternative technical solutions that achieve the same user experience goal but are more feasible or performant. My goal is always to find a middle ground that maintains design integrity while ensuring technical excellence."
      },
      {
        id: "frontend_3",
        question: "How do you stay current with the rapidly changing landscape of frontend frameworks and tools?",
        sampleAnswer: "I follow influential frontend developers on Twitter, subscribe to newsletters like 'Frontend Focus', and regularly explore new projects on GitHub. I also enjoy attending local tech meetups and watching recordings from major conferences like React Conf or VueConf. Hands-on experimentation with new tools in side projects is my favorite way to learn."
      },
      {
        id: "frontend_4",
        question: "What is your philosophy on web accessibility (a11y)?",
        sampleAnswer: "I believe web accessibility is not just a feature, but a fundamental responsibility of every frontend developer. I strive to follow WCAG guidelines and use semantic HTML to ensure that our applications are usable by everyone, including people with disabilities. Building inclusively from the start always leads to a better experience for all users."
      },
      {
        id: "frontend_5",
        question: "How do you handle cross-browser compatibility issues?",
        sampleAnswer: "I use tools like BrowserStack or Sauce Labs to test my work across different browsers and devices throughout the development process. I also rely on 'Can I Use' to check feature support and use progressive enhancement or polyfills when necessary. Writing standards-compliant code and utilizing modern build tools also helps minimize these issues."
      },
      {
        id: "frontend_6",
        question: "Describe a time you had to optimize the performance of a web application.",
        sampleAnswer: "I once worked on a project where the initial page load was very slow due to large image sizes and unoptimized JavaScript. I implemented lazy loading for images, introduced code-splitting to reduce the main bundle size, and optimized our assets using modern compression techniques. These changes resulted in a 40% improvement in the Lighthouse performance score."
      },
      {
        id: "frontend_7",
        question: "How do you ensure a consistent look and feel across a large application?",
        sampleAnswer: "I am a strong advocate for using design systems and component libraries. By building a set of reusable, well-documented components, we can ensure visual and functional consistency across the entire app. I also follow strict CSS architectures like BEM or use CSS-in-JS libraries to keep styles modular and maintainable."
      },
      {
        id: "frontend_8",
        question: "Tell me about a time you had to deal with a difficult client or stakeholder regarding a frontend feature.",
        sampleAnswer: "A stakeholder once insisted on a complex animation that I knew would significantly degrade performance on mobile devices. I created a small prototype showing both the original idea and a simplified, more performant version. By presenting data on how the original idea would impact user retention, I was able to convince them to go with the optimized version."
      },
      {
        id: "frontend_9",
        question: "How do you balance the need for new features with the need to address technical debt in the frontend?",
        sampleAnswer: "I believe in a transparent and data-driven approach. I regularly track areas of the codebase that are difficult to maintain or have performance bottlenecks. I then advocate for allocating a percentage of each sprint's capacity to refactoring and addressing technical debt, explaining the long-term benefits in terms of developer velocity and application stability."
      },
      {
        id: "frontend_10",
        question: "What is your approach to testing frontend code?",
        sampleAnswer: "I follow the testing trophy model, prioritizing integration tests with tools like React Testing Library and end-to-end tests with Cypress or Playwright. I also write unit tests for critical business logic and utility functions. My goal is to achieve a high level of confidence that the application works as expected from the user's perspective."
      },
      {
        id: "frontend_11",
        question: "How do you handle state management in large-scale frontend applications?",
        sampleAnswer: "I start by using local component state for simple use cases. For more complex, global state, I evaluate the needs of the application before choosing a tool like Redux, MobX, or the Context API. I focus on keeping the state structure flat and predictable, ensuring that data flows through the application in a clean and understandable way."
      },
      {
        id: "frontend_12",
        question: "What is your experience with responsive design and mobile-first development?",
        sampleAnswer: "I always take a mobile-first approach, starting with the smallest screen sizes and then adding complexity for larger displays using CSS media queries. I use flexible grid layouts and responsive units like rems and percentages to ensure the interface adapts seamlessly to any device. Testing on real devices is also a crucial part of my workflow."
      },
      {
        id: "frontend_13",
        question: "How do you collaborate with backend developers to define API contracts?",
        sampleAnswer: "I believe in early and frequent communication. I like to participate in the design phase of the API to ensure the data structure aligns with the needs of the frontend. We often use tools like Swagger or GraphQL schemas to define and document the API contract, which helps both teams work independently and reduces integration issues."
      },
      {
        id: "frontend_14",
        question: "Tell me about a frontend feature you are particularly proud of building.",
        sampleAnswer: "I recently built a complex data visualization dashboard that allowed users to interactively explore large datasets. I used D3.js for the charts and implemented advanced filtering and sorting capabilities. The feedback from users was overwhelmingly positive, as it helped them gain valuable insights from their data much more easily."
      },
      {
        id: "frontend_15",
        question: "How do you handle disagreements within the frontend team regarding architectural choices?",
        sampleAnswer: "I encourage open discussions where everyone can present their ideas and the reasoning behind them. We then evaluate the different options based on factors like maintainability, performance, and team familiarity. If we can't reach a consensus, we might do a quick POC of the top contenders to see which one works better in practice."
      },
      {
        id: "frontend_16",
        question: "What is your view on the role of SEO in frontend development?",
        sampleAnswer: "I believe frontend developers play a key role in SEO by ensuring the application is fast, mobile-friendly, and has a clean, semantic structure. I'm familiar with techniques like server-side rendering (SSR) and static site generation (SSG) to improve crawlability and indexability. Proper use of meta tags and structured data is also essential."
      },
      {
        id: "frontend_17",
        question: "How do you manage assets like images and fonts to ensure optimal load times?",
        sampleAnswer: "I use modern image formats like WebP, implement responsive images using the srcset attribute, and utilize lazy loading. For fonts, I use font-display: swap to prevent layout shifts and only include the necessary character sets. I also leverage CDN caching and browser caching to further improve performance."
      },
      {
        id: "frontend_18",
        question: "Describe your experience with modern CSS features like Grid and Flexbox.",
        sampleAnswer: "I use Flexbox and CSS Grid almost exclusively for layouts as they provide much more power and flexibility than older methods. I am comfortable building complex, responsive layouts with Grid and using Flexbox for component-level alignment. I also enjoy using CSS variables for consistent theming and easier maintenance."
      },
      {
        id: "frontend_19",
        question: "How do you stay organized when working on multiple frontend projects simultaneously?",
        sampleAnswer: "I use task management tools like Todoist or Notion to keep track of my individual tasks and deadlines. I also try to dedicate focused blocks of time to each project to minimize the cost of context switching. Maintaining clear documentation and well-organized codebases also helps me quickly pick up where I left off."
      },
      {
        id: "frontend_20",
        question: "Why are you the right fit for this Frontend Developer role?",
        sampleAnswer: "I have a deep passion for creating beautiful, performant, and accessible user interfaces. I possess a strong technical skill set in modern frontend technologies and a proven track record of collaborating effectively with designers and backend teams. My focus on user experience and my commitment to continuous learning make me a valuable asset to any frontend team."
      }
    ]
  },
  {
    id: "backend-developer",
    title: "Backend Developer",
    icon: "Server",
    description: "Backend-focused HR questions exploring scalability, API design, system reliability, and database management.",
    questions: [
      {
        id: "backend_1",
        question: "What interests you most about backend development?",
        sampleAnswer: "I'm fascinated by the underlying logic and architecture that powers complex applications. I enjoy the challenge of building scalable, reliable systems that can handle large volumes of data and traffic. There's a certain satisfaction in designing elegant solutions for difficult problems like data consistency and system performance."
      },
      {
        id: "backend_2",
        question: "How do you approach designing a scalable backend system?",
        sampleAnswer: "I start by understanding the expected load and growth patterns of the application. I then consider various architectural patterns like microservices, load balancing, and caching strategies. I also focus on choosing the right database for the specific use case and ensuring that the system is designed to be horizontally scalable from the beginning."
      },
      {
        id: "backend_3",
        question: "How do you ensure the security of the backend systems you build?",
        sampleAnswer: "I follow industry-standard security practices like the OWASP Top 10 guidelines. I implement robust authentication and authorization mechanisms, use encryption for sensitive data at rest and in transit, and always validate and sanitize user input to prevent common attacks like SQL injection and XSS. Regular security audits and dependency updates are also a key part of my process."
      },
      {
        id: "backend_4",
        question: "Tell me about a time you had to debug a complex issue in a production environment.",
        sampleAnswer: "I once encountered a sporadic memory leak in a production service that was causing periodic crashes. I used profiling tools to identify the source of the leak and carefully analyzed the logs to find the specific sequence of events that triggered it. After identifying the root cause in a third-party library, I implemented a workaround and contributed a fix back to the library's maintainers."
      },
      {
        id: "backend_5",
        question: "What is your approach to designing and documenting APIs?",
        sampleAnswer: "I follow RESTful principles or use GraphQL depending on the project requirements. I focus on creating intuitive, consistent, and well-versioned endpoints. I use tools like Swagger or OpenApi to automatically generate and maintain clear documentation, making it easy for frontend developers and other stakeholders to understand and use the API."
      },
      {
        id: "backend_6",
        question: "How do you handle database migrations in a live production environment?",
        sampleAnswer: "I believe in a cautious and incremental approach. I use migration tools to version our database schema and always test migrations thoroughly in a staging environment that mirrors production. For large-scale migrations, I use techniques like expand-contract (also known as blue-green migrations) to ensure zero downtime and easy rollback if any issues occur."
      },
      {
        id: "backend_7",
        question: "What is your experience with different types of databases (SQL vs. NoSQL)?",
        sampleAnswer: "I have extensive experience with both SQL databases like PostgreSQL and MySQL, and NoSQL databases like MongoDB and Redis. I understand the trade-offs between them in terms of data consistency, scalability, and flexibility. My choice of database is always driven by the specific requirements of the application and the nature of the data it needs to handle."
      },
      {
        id: "backend_8",
        question: "How do you approach error handling and logging in the backend?",
        sampleAnswer: "I implement a centralized logging system that captures relevant information like error messages, stack traces, and request context. I use different log levels (e.g., INFO, WARN, ERROR) to help quickly identify and prioritize issues. I also ensure that the API returns meaningful error codes and messages to the client while avoiding leaking sensitive information."
      },
      {
        id: "backend_9",
        question: "Tell me about a time you had to deal with a significant amount of technical debt in a backend codebase.",
        sampleAnswer: "I once inherited a legacy backend system that was difficult to test and maintain due to highly coupled code and lack of documentation. I started by writing integration tests for the most critical paths to ensure no regressions during refactoring. I then incrementally modularized the codebase, following SOLID principles, and documented the key components and their interactions."
      },
      {
        id: "backend_10",
        question: "How do you ensure the reliability and availability of your backend services?",
        sampleAnswer: "I use a combination of automated testing, monitoring, and alerting. I write thorough unit, integration, and end-to-end tests to catch bugs early. I also use monitoring tools to track key performance metrics and set up alerts for any anomalies. Implementing circuit breakers and retries for external service calls also helps improve the overall system resilience."
      },
      {
        id: "backend_11",
        question: "What is your experience with containerization and cloud platforms?",
        sampleAnswer: "I am proficient in using Docker for containerizing backend services, which ensures consistent environments across development and production. I also have experience deploying and managing applications on cloud platforms like AWS or Google Cloud, utilizing services like EC2, S3, and RDS. I'm familiar with CI/CD pipelines for automated deployments."
      },
      {
        id: "backend_12",
        question: "How do you approach performance tuning for a backend application?",
        sampleAnswer: "I start by identifying bottlenecks using profiling and monitoring tools. I then look for opportunities to optimize database queries, implement caching at various levels, and improve the efficiency of the code itself. I also consider architectural changes like introducing asynchronous processing for long-running tasks to improve response times."
      },
      {
        id: "backend_13",
        question: "How do you collaborate with frontend developers to ensure a smooth integration between the frontend and backend?",
        sampleAnswer: "I believe in clear communication and shared understanding. I like to involve frontend developers early in the API design process to ensure the data structures meet their needs. We use tools like Swagger to provide clear API documentation and often use mock servers to allow the frontend team to start their work before the backend is fully implemented."
      },
      {
        id: "backend_14",
        question: "Describe your experience with message queues and asynchronous processing.",
        sampleAnswer: "I have used message queues like RabbitMQ and Kafka to decouple services and handle long-running or background tasks asynchronously. This helps improve the responsiveness of the main application and makes the system more resilient to bursts of traffic. I'm familiar with patterns like worker queues and pub/sub for different use cases."
      },
      {
        id: "backend_15",
        question: "How do you handle sensitive data and ensure compliance with regulations like GDPR?",
        sampleAnswer: "I take data privacy very seriously. I implement strict access controls, use encryption for sensitive data, and ensure that we only collect and store the data that is absolutely necessary. I'm also familiar with the requirements of regulations like GDPR and ensure that our systems provide the necessary features for data access, rectification, and deletion."
      },
      {
        id: "backend_16",
        question: "What is your approach to testing backend code?",
        sampleAnswer: "I believe in a comprehensive testing strategy that includes unit tests for individual functions, integration tests for service interactions, and end-to-end tests for critical business processes. I also value property-based testing and contract testing to ensure the robustness and compatibility of our APIs. Automated testing is a core part of my CI/CD workflow."
      },
      {
        id: "backend_17",
        question: "How do you stay updated with the latest trends and technologies in backend development?",
        sampleAnswer: "I follow industry leaders and tech companies on their engineering blogs, participate in online forums like Hacker News and Reddit, and attend technical conferences. I also enjoy exploring new programming languages and frameworks in my free time and contributing to open-source projects when possible."
      },
      {
        id: "backend_18",
        question: "Tell me about a challenging technical decision you had to make in a backend project.",
        sampleAnswer: "I once had to decide between using a monolithic architecture or moving to microservices for a rapidly growing application. After carefully evaluating the team's size, the complexity of the domain, and our scalability needs, I recommended a modular monolith approach. This allowed us to maintain development velocity while preparing the system for a future transition to microservices if needed."
      },
      {
        id: "backend_19",
        question: "How do you manage your time and tasks when working on complex backend features?",
        sampleAnswer: "I use a combination of task management tools and time-blocking techniques. I break down large features into smaller, more manageable sub-tasks and estimate the effort required for each. I then prioritize these tasks based on their importance and dependencies, and dedicate focused blocks of time to work on each one, minimizing distractions."
      },
      {
        id: "backend_20",
        question: "Why should we hire you as a Backend Developer?",
        sampleAnswer: "I have a strong technical foundation in backend development, a deep understanding of scalable architectures, and a proven track record of building reliable and secure systems. I am a proactive problem-solver with excellent communication skills and a passion for continuous learning. My commitment to quality and my ability to collaborate effectively in a team make me an ideal candidate for this role."
      }
    ]
  }
];
