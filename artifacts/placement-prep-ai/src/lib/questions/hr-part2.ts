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

export const hrPart2: HRCategory[] = [
  {
    id: "full-stack-developer",
    title: "Full Stack Developer",
    icon: "Layers",
    description: "Questions focusing on bridging the gap between frontend and backend systems.",
    questions: [
      {
        id: "fs_1",
        question: "How do you handle context-switching between frontend and backend tasks during a sprint?",
        sampleAnswer: "I manage context-switching by dedicating focused blocks of time to specific layers of the stack and maintaining clear documentation. I also find that writing unit tests first helps me define the interface between the two, making it easier to pick up where I left off."
      },
      {
        id: "fs_2",
        question: "Describe a time you had to take end-to-end ownership of a feature.",
        sampleAnswer: "In my last project, I was responsible for a real-time notification system. I designed the database schema, built the Node.js WebSocket server, and implemented the React UI components. This allowed me to ensure data consistency and performance across the entire flow."
      },
      {
        id: "fs_3",
        question: "How do you decide whether a piece of logic should reside on the frontend or the backend?",
        sampleAnswer: "I prioritize security and data integrity by keeping business logic and validation on the backend. The frontend should primarily handle UI state and presentation logic. However, I might duplicate simple validation on the frontend to provide immediate user feedback."
      },
      {
        id: "fs_4",
        question: "Tell me about a complex debugging session that spanned both the frontend and backend.",
        sampleAnswer: "I once encountered an issue where data was appearing incorrectly in the UI only for specific users. By tracing the request from the browser network tab through the API gateway and into the database logs, I discovered a race condition in the session management service that only triggered under high latency."
      },
      {
        id: "fs_5",
        question: "How do you ensure your API designs are empathetic to the frontend developer's needs?",
        sampleAnswer: "I focus on creating RESTful or GraphQL endpoints that provide exactly the data the UI needs without excessive over-fetching. I also prioritize clear error messages and consistent naming conventions, often consulting with the frontend team during the design phase."
      },
      {
        id: "fs_6",
        question: "How do you approach learning a new technology on either side of the stack?",
        sampleAnswer: "I usually start by building a small proof-of-concept to understand the core principles and how it integrates with other parts of the system. I then dive into the official documentation and community best practices to ensure I'm using the tool effectively and securely."
      },
      {
        id: "fs_7",
        question: "What are the biggest challenges of being a full-stack developer in a large team?",
        sampleAnswer: "One challenge is keeping up with the rapid pace of change in both frontend and backend ecosystems. I address this by focusing on fundamental principles like design patterns and system architecture, while specializing in a few key frameworks."
      },
      {
        id: "fs_8",
        question: "How do you manage your time when you have critical bugs in both the UI and the API?",
        sampleAnswer: "I prioritize based on user impact and system stability. Usually, a backend bug affecting data integrity takes precedence, but if a UI bug prevents all users from logging in, I would address that first or coordinate with a teammate to parallelize the fix."
      },
      {
        id: "fs_9",
        question: "Tell me about a time you suggested an architectural change that improved the full-stack performance.",
        sampleAnswer: "I noticed that our dashboard was slow due to multiple API calls. I proposed and implemented a dedicated aggregation endpoint that fetched all necessary data in a single request, which reduced load times by 40% and simplified the frontend state management."
      },
      {
        id: "fs_10",
        question: "How do you maintain code quality and consistency across different languages or frameworks?",
        sampleAnswer: "I rely on automated linting, formatting tools, and shared coding standards within the team. I also advocate for cross-stack code reviews, which help spread knowledge and ensure that both frontend and backend developers understand the full system."
      },
      {
        id: "fs_11",
        question: "What is your preference: working solo on a full feature or collaborating in a specialized team?",
        sampleAnswer: "I enjoy both, but I find collaboration most rewarding because it allows for diverse perspectives and deeper specialization. When working solo, I appreciate the speed of decision-making and the clear vision of the end-to-end implementation."
      },
      {
        id: "fs_12",
        question: "How do you handle technical debt when you're responsible for both the frontend and backend?",
        sampleAnswer: "I advocate for 'boy scout rule' development—leaving the code cleaner than I found it. I also maintain a prioritized backlog of technical debt and try to allocate a small percentage of each sprint to refactoring critical areas that affect both sides of the stack."
      },
      {
        id: "fs_13",
        question: "Describe your approach to testing a full-stack application.",
        sampleAnswer: "I use a pyramid approach: heavy unit testing for business logic, integration tests for API endpoints and database interactions, and a focused set of end-to-end tests using tools like Cypress or Playwright to verify the most critical user journeys."
      },
      {
        id: "fs_14",
        question: "How do you stay updated with both frontend and backend trends?",
        sampleAnswer: "I follow key industry leaders on social media, subscribe to curated newsletters, and participate in local developer meetups. I also set aside time each week for 'exploratory learning' where I try out new libraries or patterns in a sandbox environment."
      },
      {
        id: "fs_15",
        question: "What tools do you use for full-stack monitoring and observability?",
        sampleAnswer: "I've used tools like Sentry for frontend error tracking and Prometheus/Grafana or Datadog for backend metrics and logging. Having a unified view of the system allows me to quickly correlate a frontend error with a specific backend bottleneck."
      },
      {
        id: "fs_16",
        question: "How do you handle security concerns that span from the browser to the database?",
        sampleAnswer: "I implement security at every layer: sanitizing inputs on the frontend, using HTTPS, implementing robust authentication/authorization on the backend, and ensuring the database is properly firewalled and encrypted at rest."
      },
      {
        id: "fs_17",
        question: "Tell me about a time you had to optimize the database for a specific frontend requirement.",
        sampleAnswer: "We had a search feature that was too slow for a 'search-as-you-type' UI. I implemented full-text indexing in the database and optimized the query to only return the necessary fields, resulting in near-instant results for the user."
      },
      {
        id: "fs_18",
        question: "How do you manage state in a complex full-stack application?",
        sampleAnswer: "I use a combination of local UI state for simple components, a global state manager like Redux or Zustand for cross-cutting concerns, and server-state libraries like React Query to handle caching and synchronization with the backend."
      },
      {
        id: "fs_19",
        question: "What is your philosophy on 'Serverless' vs. traditional server-based architectures?",
        sampleAnswer: "I believe in choosing the right tool for the job. Serverless is great for scalability and reducing operational overhead for event-driven tasks, while traditional servers offer more control and predictability for long-running processes or complex stateful applications."
      },
      {
        id: "fs_20",
        question: "How do you communicate technical decisions to non-technical stakeholders?",
        sampleAnswer: "I focus on the business impact—how a decision affects user experience, performance, or long-term maintenance costs. I avoid jargon and use analogies where possible to ensure everyone understands the trade-offs involved in our architectural choices."
      }
    ]
  },
  {
    id: "java-developer",
    title: "Java Developer",
    icon: "Coffee",
    description: "Questions for Java professionals focusing on enterprise systems and long-term maintenance.",
    questions: [
      {
        id: "java_1",
        question: "How do you ensure long-term maintainability in a large-scale Java codebase?",
        sampleAnswer: "I prioritize clean code principles, consistent naming conventions, and thorough documentation. I also leverage design patterns like Dependency Injection and Factory patterns to keep components decoupled and easier to test or replace over time."
      },
      {
        id: "java_2",
        question: "What is your approach to working with legacy Java code?",
        sampleAnswer: "I start by writing tests to understand the current behavior before making any changes. I then refactor incrementally using the 'strangler pattern' if necessary, focusing on improving readability and modularity without breaking existing functionality."
      },
      {
        id: "java_3",
        question: "How do you apply Object-Oriented Programming (OOP) principles to solve complex business problems?",
        sampleAnswer: "I use encapsulation to hide internal state, inheritance and polymorphism to handle variations in behavior, and abstraction to define clear interfaces. This helps in creating a system that is both flexible and resilient to changing requirements."
      },
      {
        id: "java_4",
        question: "Describe your experience with Java Build tools like Maven or Gradle.",
        sampleAnswer: "I am proficient in managing dependencies, defining build lifecycles, and creating custom plugins. I value these tools for ensuring reproducible builds and automating repetitive tasks like testing, packaging, and deployment."
      },
      {
        id: "java_5",
        question: "How do you handle memory management and performance tuning in the JVM?",
        sampleAnswer: "I use profiling tools like JVisualVM or YourKit to identify memory leaks and CPU bottlenecks. I also pay close attention to object creation patterns, garbage collection settings, and efficient use of data structures to optimize performance."
      },
      {
        id: "java_6",
        question: "What is your philosophy on unit testing and TDD in Java development?",
        sampleAnswer: "I believe unit testing is essential for catching bugs early and enabling confident refactoring. I use frameworks like JUnit and Mockito to write expressive tests and strive for high coverage of critical business logic."
      },
      {
        id: "java_7",
        question: "How do you manage database transactions and concurrency in Java applications?",
        sampleAnswer: "I typically use the Spring framework's @Transactional annotation for declarative transaction management. For concurrency, I leverage the java.util.concurrent package and pay careful attention to thread safety and locking strategies."
      },
      {
        id: "java_8",
        question: "Tell me about a time you had to optimize a slow SQL query in a Java application.",
        sampleAnswer: "I used Hibernate's SQL logging to identify a 'N+1 select' problem. I resolved it by using 'join fetch' in the HQL query and adding appropriate indexes to the database, which significantly improved the performance of the data retrieval."
      },
      {
        id: "java_9",
        question: "How do you stay current with the evolving Java ecosystem (e.g., newer Java versions)?",
        sampleAnswer: "I regularly read the OpenJDK mailing lists, follow Java Champions on social media, and attend conferences like Devoxx or JavaOne. I also enjoy experimenting with new features like Records, Sealed Classes, and Virtual Threads in personal projects."
      },
      {
        id: "java_10",
        question: "What are the most important qualities of a well-designed Java API?",
        sampleAnswer: "A good API should be intuitive, consistent, and well-documented. It should use appropriate exception handling and provide clear feedback to the caller. I also believe in keeping the API surface as small as possible to minimize complexity."
      },
      {
        id: "java_11",
        question: "Describe your experience with the Spring Framework (Boot, Security, Data).",
        sampleAnswer: "I have extensive experience using Spring Boot for rapid microservices development, Spring Security for robust authentication and authorization, and Spring Data for simplified database access. I appreciate the 'convention over configuration' approach it offers."
      },
      {
        id: "java_12",
        question: "How do you handle exceptions and error reporting in a multi-layered Java application?",
        sampleAnswer: "I use a global exception handling strategy, often with Spring's @ControllerAdvice, to map internal exceptions to meaningful HTTP responses. I also ensure that errors are logged with sufficient context for debugging while avoiding sensitive data exposure."
      },
      {
        id: "java_13",
        question: "What is your approach to code reviews within a Java team?",
        sampleAnswer: "I view code reviews as a collaborative learning opportunity. I focus on logic, readability, and adherence to team standards, providing constructive feedback and being open to suggestions on my own code."
      },
      {
        id: "java_14",
        question: "Tell me about a time you had to deal with a difficult technical disagreement in your team.",
        sampleAnswer: "We once disagreed on whether to use a microservices or monolithic architecture for a new project. I facilitated a discussion where we listed the pros and cons of each, eventually reaching a consensus on a modular monolith that could be easily split later if needed."
      },
      {
        id: "java_15",
        question: "How do you document your code and architectural decisions?",
        sampleAnswer: "I use Javadoc for API documentation and maintain a project wiki or README for higher-level architectural overviews and setup instructions. I also believe in using Architecture Decision Records (ADRs) to document the 'why' behind key choices."
      },
      {
        id: "java_16",
        question: "What is your experience with containerization (Docker) for Java applications?",
        sampleAnswer: "I am proficient in creating Dockerfiles for Java apps, optimizing image sizes, and using multi-stage builds. I value containerization for providing consistent environments across development, testing, and production."
      },
      {
        id: "java_17",
        question: "How do you handle security vulnerabilities in third-party Java libraries?",
        sampleAnswer: "I use tools like OWASP Dependency-Check or Snyk to regularly scan for known vulnerabilities. When a vulnerability is found, I prioritize updating the library or finding a secure alternative, while also considering the impact on existing functionality."
      },
      {
        id: "java_18",
        question: "Describe your approach to designing scalable and resilient Java microservices.",
        sampleAnswer: "I focus on loose coupling, asynchronous communication using message brokers like Kafka, and implementing patterns like Circuit Breaker and Bulkhead to prevent cascading failures. I also ensure each service is independently deployable and scalable."
      },
      {
        id: "java_19",
        question: "What are the benefits and drawbacks of using a heavy framework like Spring in a Java project?",
        sampleAnswer: "The benefits include high productivity, a large ecosystem, and robust community support. The drawbacks can be a steep learning curve, increased startup time, and potential for 'magic' behavior that can be difficult to debug. I always weigh these factors before choosing a framework."
      },
      {
        id: "java_20",
        question: "How do you mentor junior Java developers and help them grow?",
        sampleAnswer: "I enjoy pair programming and providing detailed, encouraging feedback on code reviews. I also recommend relevant books and online courses, and share my own experiences with common pitfalls and best practices in Java development."
      }
    ]
  },
  {
    id: "general-freshers",
    title: "General Freshers HR Interview",
    icon: "GraduationCap",
    description: "Common HR questions for fresh graduates entering the professional world.",
    questions: [
      {
        id: "gen_1",
        question: "Tell me about yourself.",
        sampleAnswer: "I am a recent graduate with a degree in Computer Science, where I developed a strong interest in software development. During my studies, I completed several projects, including a web-based library management system, and I am eager to apply my technical skills and enthusiasm to a professional role."
      },
      {
        id: "gen_2",
        question: "Why do you want to work for this company?",
        sampleAnswer: "I have been following your company's recent innovations in the fintech space, and I am impressed by your commitment to using cutting-edge technology to solve real-world problems. I believe my skills and passion for developing high-quality software align perfectly with your company's goals."
      },
      {
        id: "gen_3",
        question: "What are your greatest strengths and weaknesses?",
        sampleAnswer: "My greatest strength is my ability to quickly learn and adapt to new technologies, as shown by my performance in various academic projects. One area I am working on is my public speaking skills; I have recently joined a local Toastmasters club to gain more confidence in presenting my ideas."
      },
      {
        id: "gen_4",
        question: "Where do you see yourself in 5 years?",
        sampleAnswer: "In five years, I hope to have become a highly skilled software engineer with a deep understanding of full-stack development. I also aspire to take on more leadership responsibilities within a team and contribute to the growth and success of the company."
      },
      {
        id: "gen_5",
        question: "Describe a challenge you faced during your studies and how you overcame it.",
        sampleAnswer: "During a group project, we encountered a major technical hurdle that threatened our deadline. I took the initiative to research potential solutions, collaborated with my teammates to implement a fix, and we were able to successfully complete the project on time."
      },
      {
        id: "gen_6",
        question: "Tell me about a time you worked in a team. What was your role?",
        sampleAnswer: "In my final year project, I was the lead developer in a team of four. My role involved coordinating tasks, conducting code reviews, and ensuring that everyone's contributions were integrated smoothly into the final product. I learned the importance of clear communication and collaboration."
      },
      {
        id: "gen_7",
        question: "What was your favorite subject in college and why?",
        sampleAnswer: "My favorite subject was Data Structures and Algorithms because it challenged me to think logically and find the most efficient ways to solve complex problems. This foundational knowledge has been invaluable in my subsequent programming projects."
      },
      {
        id: "gen_8",
        question: "Tell me about your internship experience.",
        sampleAnswer: "During my internship at XYZ Corp, I worked on a team that was developing a new mobile app. I was responsible for implementing several key features and learned a lot about the software development lifecycle, including version control and agile methodologies."
      },
      {
        id: "gen_9",
        question: "What are your hobbies and interests outside of work?",
        sampleAnswer: "I enjoy playing chess, which helps me develop my strategic thinking and problem-solving skills. I also like to contribute to open-source projects on GitHub, as it allows me to collaborate with other developers and learn from their expertise."
      },
      {
        id: "gen_10",
        question: "What are your salary expectations?",
        sampleAnswer: "As a fresh graduate, my primary focus is on finding a role where I can grow and contribute. Based on my research for similar entry-level positions in this industry, I am looking for a salary in the range of [X to Y], but I am open to negotiation based on the overall compensation package."
      },
      {
        id: "gen_11",
        question: "Are you willing to relocate for this position?",
        sampleAnswer: "Yes, I am fully open to relocating for the right opportunity. I am excited about the prospect of living in a new city and believe that I can adapt quickly to a new environment."
      },
      {
        id: "gen_12",
        question: "How do you handle criticism or feedback on your work?",
        sampleAnswer: "I view feedback as a valuable tool for growth and improvement. I always try to listen objectively, ask clarifying questions, and use the feedback to refine my skills and produce better work in the future."
      },
      {
        id: "gen_13",
        question: "What makes you a good fit for this role?",
        sampleAnswer: "I have a strong foundation in the required technical skills, a passion for continuous learning, and a proven ability to work well in a team. I am also highly motivated and eager to contribute my energy and ideas to your company's success."
      },
      {
        id: "gen_14",
        question: "How do you manage your time when you have multiple deadlines?",
        sampleAnswer: "I use a combination of to-do lists and calendar reminders to prioritize my tasks based on their urgency and importance. I also break down larger projects into smaller, more manageable steps to ensure that I stay on track."
      },
      {
        id: "gen_15",
        question: "Tell me about a time you had to learn a new skill quickly.",
        sampleAnswer: "During a hackathon, I had to learn a new frontend framework in just 24 hours to build our project. I spent the first few hours diving into the documentation and tutorials, and was able to successfully implement the UI for our application."
      },
      {
        id: "gen_16",
        question: "What are your long-term career goals?",
        sampleAnswer: "My long-term goal is to become an expert in my field and contribute to the development of innovative products that have a positive impact on society. I also hope to take on leadership roles and mentor the next generation of developers."
      },
      {
        id: "gen_17",
        question: "How do you stay motivated when working on repetitive tasks?",
        sampleAnswer: "I try to find ways to automate the task or make it more efficient. I also keep the end goal in mind and remind myself of how my work contributes to the overall success of the project."
      },
      {
        id: "gen_18",
        question: "What is your proudest academic achievement?",
        sampleAnswer: "My proudest achievement was winning the 'Best Project' award for my final year project. It was the culmination of months of hard work and collaboration, and it was incredibly rewarding to see our efforts recognized by the faculty."
      },
      {
        id: "gen_19",
        question: "How do you handle stress and pressure?",
        sampleAnswer: "I stay calm and focused by breaking down the problem into smaller, more manageable parts. I also find that regular exercise and mindfulness practices help me maintain a healthy work-life balance and manage stress effectively."
      },
      {
        id: "gen_20",
        question: "Do you have any questions for us?",
        sampleAnswer: "Yes, I'm curious about the team structure and what a typical day looks like for someone in this role. I'd also love to hear about the opportunities for professional development and growth within the company."
      }
    ]
  }
];
