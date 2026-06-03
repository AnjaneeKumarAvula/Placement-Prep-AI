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

export const hrPart3: HRCategory[] = [
  {
    id: "python-developer",
    title: "Python Developer",
    icon: "Terminal",
    description: "Questions focused on scripting, automation, and data environment collaboration.",
    questions: [
      {
        id: "py_dev_1",
        question: "How do you ensure your Python scripts are maintainable and readable for other team members?",
        sampleAnswer: "I strictly follow PEP 8 guidelines and use meaningful variable names to ensure clarity. I also believe in writing comprehensive docstrings and modularizing code into reusable functions or classes. Additionally, I use type hinting to make the data flow more explicit and easier to debug."
      },
      {
        id: "py_dev_2",
        question: "Describe a situation where you used Python to automate a repetitive task. What was the impact?",
        sampleAnswer: "In my previous role, I noticed that generating weekly performance reports took several hours of manual data entry. I developed a Python script using Pandas and Openpyxl to automate the data extraction and formatting. This reduced the task duration to just five minutes, allowing the team to focus on analyzing the data rather than preparing it."
      },
      {
        id: "py_dev_3",
        question: "How do you handle dependency management in your Python projects?",
        sampleAnswer: "I always use virtual environments, typically through 'venv' or 'conda', to isolate project dependencies. I maintain a 'requirements.txt' or 'pyproject.toml' file to ensure consistency across different development and production environments. For larger projects, I prefer using tools like Poetry for better dependency resolution and packaging."
      },
      {
        id: "py_dev_4",
        question: "When working in a Data or ML environment, how do you collaborate with non-technical stakeholders?",
        sampleAnswer: "I focus on translating complex technical concepts into business outcomes. For instance, instead of explaining the intricacies of a model's hyperparameters, I describe how the model improves accuracy or reduces costs. I use visualizations and clear summaries to ensure that stakeholders can make informed decisions based on the data findings."
      },
      {
        id: "py_dev_5",
        question: "Have you ever contributed to an open-source Python project? What did you learn?",
        sampleAnswer: "Yes, I've contributed several bug fixes and documentation improvements to a popular web scraping library. The experience taught me the importance of rigorous code reviews and the value of clear communication within a distributed team. It also helped me appreciate the impact of well-maintained documentation on a project's adoption."
      },
      {
        id: "py_dev_6",
        question: "How do you stay updated with the latest changes and features in the Python ecosystem?",
        sampleAnswer: "I regularly follow the Python Software Foundation blog and listen to podcasts like 'Talk Python to Me'. I also participate in local Python user groups and attend conferences like PyCon when possible. Experimenting with new libraries in personal side projects is another way I keep my skills sharp and relevant."
      },
      {
        id: "py_dev_7",
        question: "Describe a time you had to optimize a slow-running Python script. What was your approach?",
        sampleAnswer: "I started by using profiling tools like 'cProfile' to identify the bottlenecks in the execution flow. I found that a nested loop was performing redundant calculations, so I replaced it with a vectorized operation using NumPy. This optimization resulted in a 70% reduction in execution time, significantly improving the script's efficiency."
      },
      {
        id: "py_dev_8",
        question: "How do you approach testing in Python? Which frameworks do you prefer?",
        sampleAnswer: "I am a strong advocate for unit testing and try to achieve high code coverage. I primarily use 'pytest' because of its powerful features and simple syntax. I also use 'unittest' for basic scenarios and incorporate 'mock' objects to isolate components and test edge cases without external dependencies."
      },
      {
        id: "py_dev_9",
        question: "How do you handle errors and exceptions in your production-level Python code?",
        sampleAnswer: "I use try-except blocks strategically to catch specific exceptions rather than using a broad 'except Exception' clause. I also ensure that errors are logged with sufficient context using the standard 'logging' library. This approach helps in quickly identifying the root cause of issues without crashing the entire application."
      },
      {
        id: "py_dev_10",
        question: "What is your experience with asynchronous programming in Python, and when would you use it?",
        sampleAnswer: "I have used 'asyncio' for I/O-bound tasks like fetching data from multiple APIs concurrently. It's particularly useful for improving the responsiveness of web applications and handling many simultaneous connections efficiently. I choose async when the application spends a lot of time waiting for external resources rather than performing heavy computations."
      }
    ]
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    icon: "BarChart2",
    description: "Questions on stakeholder communication, data storytelling, and insights presentation.",
    questions: [
      {
        id: "da_1",
        question: "How do you approach a situation where a stakeholder's request for data is ambiguous or unclear?",
        sampleAnswer: "I initiate a follow-up meeting to understand the underlying business question they are trying to answer. I ask clarifying questions about the target audience, the desired format, and the specific decisions that will be made based on the data. This ensures that the final analysis is both relevant and actionable for the stakeholder."
      },
      {
        id: "da_2",
        question: "Describe a time you used data storytelling to influence a business decision.",
        sampleAnswer: "I once analyzed customer churn data and noticed a significant drop-off at a specific point in the user journey. Instead of just presenting a spreadsheet, I created a visual narrative showing the correlation between feature usage and retention. This led the product team to prioritize a redesign of that feature, which ultimately reduced churn by 15%."
      },
      {
        id: "da_3",
        question: "How do you choose the right visualization tool for a specific dataset or audience?",
        sampleAnswer: "I consider the complexity of the data and the technical proficiency of the audience. For executive summaries, I prefer clean and simple charts in tools like Tableau or Power BI that highlight key trends. For more technical audiences who need to explore the data, I might provide interactive dashboards or detailed reports with more granular filtering options."
      },
      {
        id: "da_4",
        question: "What is your process for ensuring the accuracy and integrity of your data analysis?",
        sampleAnswer: "I start by performing thorough data cleaning to identify and handle missing or outlier values. I then cross-reference my results with known benchmarks or previous reports to ensure consistency. I also document every step of my transformation process so that the analysis can be audited and reproduced by others if necessary."
      },
      {
        id: "da_5",
        question: "How do you handle a situation where your data findings contradict a senior leader's intuition?",
        sampleAnswer: "I present my findings objectively, focusing on the evidence and the methodology used to arrive at the conclusion. I acknowledge their perspective and suggest further deep-dives or A/B tests to validate the results. By framing the data as a tool for risk mitigation rather than a personal challenge, I find it easier to foster a data-driven culture."
      },
      {
        id: "da_6",
        question: "How do you stay current with new data analysis tools and techniques?",
        sampleAnswer: "I regularly take online courses on platforms like Coursera and participate in data science communities on Kaggle. I also enjoy experimenting with new libraries in R or Python for statistical modeling. Keeping up with industry blogs and attending webinars helps me stay aware of emerging trends like automated machine learning and advanced data governance."
      },
      {
        id: "da_7",
        question: "Describe a challenging data cleaning project you worked on. How did you overcome the issues?",
        sampleAnswer: "I once dealt with a dataset that had inconsistent date formats and multiple duplicate entries from different source systems. I wrote a series of SQL scripts to standardize the data and used fuzzy matching algorithms to identify and merge duplicate records. This resulted in a clean 'single source of truth' that significantly improved the reliability of our reporting."
      },
      {
        id: "da_8",
        question: "How do you prioritize multiple data requests with competing deadlines?",
        sampleAnswer: "I evaluate each request based on its potential business impact and the urgency of the decision it supports. I communicate transparently with stakeholders about my current workload and negotiate realistic timelines. If necessary, I provide 'quick-win' preliminary insights while working on the more comprehensive analysis in the background."
      },
      {
        id: "da_9",
        question: "What do you think is the most important skill for a Data Analyst, and why?",
        sampleAnswer: "I believe critical thinking is the most essential skill. Beyond knowing how to use tools, a great analyst must be able to ask the right questions and interpret results within the broader business context. It's about understanding the 'why' behind the numbers and being able to provide insights that drive meaningful change."
      },
      {
        id: "da_10",
        question: "How do you present complex insights to a non-technical audience?",
        sampleAnswer: "I focus on the 'so what?' by highlighting the most important takeaways first. I avoid technical jargon and use analogies to explain complex statistical concepts. I also rely heavily on clear, uncluttered visualizations that guide the viewer's eye to the most relevant information, ensuring the core message is easily understood."
      }
    ]
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    icon: "Brain",
    description: "Questions on research vs production, explaining models, and hypothesis validation.",
    questions: [
      {
        id: "ds_1",
        question: "How do you balance the need for model accuracy with the requirements of a production environment?",
        sampleAnswer: "I believe in an iterative approach where I first deploy a simple, robust baseline model that meets basic performance and latency requirements. I then gradually introduce more complex architectures, carefully monitoring the trade-off between increased accuracy and higher computational costs. This ensures that the model is both effective and sustainable in a real-world setting."
      },
      {
        id: "ds_2",
        question: "Describe a time you had to explain a complex machine learning model to a non-technical stakeholder.",
        sampleAnswer: "When presenting a recommendation engine to the marketing team, I compared it to a personal shopper who learns your preferences over time. I focused on how the model uses past behavior to predict future interests, rather than explaining the underlying matrix factorization. This helped them understand the value of the tool without getting bogged down in the math."
      },
      {
        id: "ds_3",
        question: "How do you approach hypothesis validation when starting a new data science project?",
        sampleAnswer: "I start by clearly defining the problem and identifying the key assumptions that need to be tested. I then perform exploratory data analysis to see if the available data supports these hypotheses. I use statistical tests and small-scale experiments to gather evidence before committing to building a full-scale machine learning model."
      },
      {
        id: "ds_4",
        question: "What is your strategy for dealing with 'dirty' or missing data in your models?",
        sampleAnswer: "I first try to understand the root cause of the data issues by talking to the data engineering team. Depending on the nature of the missingness, I might use imputation techniques, create 'missingness' indicators, or in some cases, remove the affected records. I always validate how these choices impact model performance to ensure the results remain robust."
      },
      {
        id: "ds_5",
        question: "How do you handle a situation where a model you developed performs well in training but poorly in production?",
        sampleAnswer: "I immediately investigate potential data leakage or differences between the training and production data distributions, often referred to as 'training-serving skew'. I also check if the model is overfitting to specific features that aren't available in real-time. I then retrain the model with a more representative dataset and implement better monitoring to catch such issues earlier."
      },
      {
        id: "ds_6",
        question: "How do you stay up-to-date with the rapidly evolving field of machine learning?",
        sampleAnswer: "I spend time each week reading latest research papers on ArXiv and following key researchers on social media. I also participate in online forums like Stack Overflow and attend industry conferences like NeurIPS or ICML. Building small prototypes of new algorithms helps me understand their practical strengths and limitations."
      },
      {
        id: "ds_7",
        question: "Describe a time you had to work with a very large dataset. How did you handle the scale?",
        sampleAnswer: "I used distributed computing frameworks like Apache Spark to process and analyze the data across a cluster. I focused on optimizing my queries and using efficient data formats like Parquet to reduce I/O overhead. This allowed me to perform complex feature engineering and model training on billions of rows without running into memory constraints."
      },
      {
        id: "ds_8",
        question: "What criteria do you use to decide when a model is 'good enough' to be deployed?",
        sampleAnswer: "I evaluate the model against pre-defined business metrics, such as conversion rate or cost savings, rather than just technical metrics like AUC or F1-score. I also perform thorough error analysis to ensure the model doesn't have significant biases against specific subgroups. Once it outperforms the current baseline and meets our safety standards, it's ready for a phased rollout."
      },
      {
        id: "ds_9",
        question: "How do you handle disagreement within a team about which modeling approach to take?",
        sampleAnswer: "I advocate for a data-driven resolution by setting up a fair 'champion-challenger' test where both approaches are evaluated on the same hold-out dataset. I encourage open discussion about the pros and cons of each method, such as interpretability versus predictive power. This ensures that the final decision is based on objective performance rather than personal preference."
      },
      {
        id: "ds_10",
        question: "What is the most important lesson you've learned from a failed data science project?",
        sampleAnswer: "I learned that high-quality data is far more important than the complexity of the algorithm. In one project, I spent weeks fine-tuning a deep learning model only to realize that the underlying data labels were inconsistent. Since then, I've prioritized data auditing and cleaning as the most critical phase of any machine learning pipeline."
      }
    ]
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX Designer",
    icon: "Palette",
    description: "Questions on design process, receiving critique, and design-dev handoff.",
    questions: [
      {
        id: "ux_1",
        question: "Can you walk us through your typical design process from initial concept to final handoff?",
        sampleAnswer: "I start with user research and empathy mapping to understand the problem I'm solving. I then move to low-fidelity wireframing and prototyping to test ideas quickly. After gathering feedback, I refine the designs into high-fidelity mockups, ensuring accessibility and brand consistency before preparing a detailed handoff package for the developers."
      },
      {
        id: "ux_2",
        question: "How do you handle receiving negative feedback or harsh critique on your designs?",
        sampleAnswer: "I view feedback as an essential part of the design process and try not to take it personally. I ask clarifying questions to understand the 'why' behind the critique and look for actionable insights. I find that focusing on the user goals helps detach my ego from the work and allows me to iterate towards a better solution."
      },
      {
        id: "ux_3",
        question: "What is your approach to collaborating with developers during the design-to-development handoff?",
        sampleAnswer: "I believe in early and frequent communication with the development team to understand technical constraints. I use tools like Figma or Zeplin to provide interactive specs, assets, and design tokens. I also make myself available for 'design QA' sessions to ensure the final implementation matches the intended user experience."
      },
      {
        id: "ux_4",
        question: "How do you stay informed about the latest design trends and accessibility standards?",
        sampleAnswer: "I regularly follow design blogs like Smashing Magazine and A List Apart, and I'm an active member of several design communities on Slack and Discord. I also make a conscious effort to study the WCAG guidelines to ensure my designs are inclusive. Attending design workshops and webinars helps me stay sharp with new tools and methodologies."
      },
      {
        id: "ux_5",
        question: "Describe a time you had to balance business requirements with user needs in a design.",
        sampleAnswer: "I once worked on a project where the business wanted to increase sign-ups by using aggressive pop-ups, which we knew would frustrate users. I proposed an alternative approach using well-timed 'nudges' and a simplified onboarding flow. This satisfied the business goal of increasing conversions while maintaining a positive and non-intrusive user experience."
      },
      {
        id: "ux_6",
        question: "How do you approach user research when you have limited time or budget?",
        sampleAnswer: "I use 'guerrilla' usability testing by asking colleagues or people in public spaces to try out a prototype. I also rely on existing data from analytics and customer support logs to identify pain points. Even small-scale qualitative feedback is better than none and can provide invaluable insights for making informed design decisions."
      },
      {
        id: "ux_7",
        question: "What role does prototyping play in your design workflow, and which tools do you prefer?",
        sampleAnswer: "Prototyping is crucial for validating interactions and flows before high-fidelity design begins. I primarily use Figma for its robust prototyping features and ease of sharing with stakeholders. For more complex animations or high-fidelity interactions, I sometimes use tools like Protopie or Framer to give developers a clearer sense of the intended motion."
      },
      {
        id: "ux_8",
        question: "How do you ensure consistency across a large application with many different screens and components?",
        sampleAnswer: "I advocate for building and maintaining a comprehensive design system with reusable components and clear style guidelines. I use Figma's library features to ensure that any change to a core component is reflected across the entire project. This not only ensures visual consistency but also speeds up the design and development process significantly."
      },
      {
        id: "ux_9",
        question: "Describe a time you had a disagreement with a product manager about a design direction. How did you resolve it?",
        sampleAnswer: "I once disagreed with a PM about the placement of a key call-to-action button. Instead of arguing based on opinion, I suggested running a quick A/B test on two versions of the design. The data clearly showed that one version led to higher engagement, which provided an objective resolution that we both felt confident in."
      },
      {
        id: "ux_10",
        question: "In your opinion, what makes a design truly 'user-centric'?",
        sampleAnswer: "A truly user-centric design is one that solves a real problem for the user with the least amount of friction possible. It's about empathy—understanding the user's context, motivations, and limitations. It's not just about how it looks, but how it works and how it makes the user feel empowered and successful in achieving their goals."
      }
    ]
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    icon: "TrendingUp",
    description: "Questions on campaign analysis, platform changes, and ROI communication.",
    questions: [
      {
        id: "dm_1",
        question: "How do you approach analyzing the performance of a multi-channel marketing campaign?",
        sampleAnswer: "I look at both macro-level metrics like overall ROI and micro-level data like click-through rates and conversion rates for each channel. I use attribution modeling to understand how different touchpoints contribute to the final sale. This help me identify which channels are most effective and where we should reallocate our budget for better results."
      },
      {
        id: "dm_2",
        question: "How do you stay on top of frequent algorithm changes on platforms like Google or Facebook?",
        sampleAnswer: "I subscribe to industry newsletters like Search Engine Journal and follow official platform blogs for the latest updates. I also participate in marketing forums where professionals share their observations and experiments. I believe in a strategy of 'continuous testing' so that we can quickly adapt our tactics when we notice shifts in performance."
      },
      {
        id: "dm_3",
        question: "Describe a time you had to balance creative storytelling with data-driven decision making.",
        sampleAnswer: "I once managed a social media campaign where the creative team wanted to use highly artistic but abstract visuals. While they were visually stunning, the initial data showed low engagement. I suggested adding clearer, data-backed value propositions to the captions and running A/B tests. The result was a campaign that was both beautiful and highly effective at driving conversions."
      },
      {
        id: "dm_4",
        question: "How do you communicate the ROI of digital marketing efforts to non-marketing stakeholders?",
        sampleAnswer: "I focus on the metrics that matter most to the business, such as Customer Acquisition Cost (CAC) and Lifetime Value (LTV). I use clear visualizations to show how marketing spend directly correlates with revenue growth. By speaking the language of the business, I can build trust and secure the necessary resources for future campaigns."
      },
      {
        id: "dm_5",
        question: "What is your process for identifying and reaching a new target audience?",
        sampleAnswer: "I start by creating detailed buyer personas based on market research and existing customer data. I then use tools like Facebook Audience Insights and Google Trends to identify where these people spend their time online. I run small, targeted pilot campaigns to test our messaging and refine our targeting based on the initial response."
      },
      {
        id: "dm_6",
        question: "How do you handle a situation where a campaign you were confident in fails to meet its goals?",
        sampleAnswer: "I conduct a thorough 'post-mortem' to understand what went wrong, looking at everything from the creative to the landing page experience. I don't see it as a failure but as a learning opportunity. I document the findings and use them to inform our next strategy, ensuring that we don't make the same mistakes twice."
      },
      {
        id: "dm_7",
        question: "What role does SEO play in your overall digital marketing strategy?",
        sampleAnswer: "I see SEO as the foundation for long-term, sustainable growth. I ensure that all our content is optimized for relevant keywords and provides genuine value to the user. While paid ads give us immediate visibility, a strong SEO strategy helps build authority and reduces our reliance on paid channels over time."
      },
      {
        id: "dm_8",
        question: "How do you approach content marketing to ensure it actually drives business results?",
        sampleAnswer: "I focus on creating content that addresses the specific pain points and questions of our target audience at each stage of the buyer's journey. Every piece of content has a clear call-to-action that guides the user toward the next step. I also track engagement and conversion metrics to see which topics and formats are most effective at moving people through the funnel."
      },
      {
        id: "dm_9",
        question: "What are your favorite tools for managing and automating marketing tasks?",
        sampleAnswer: "I'm a big fan of HubSpot for CRM and email marketing automation, as it provides a holistic view of the customer journey. For social media management, I use tools like Buffer or Hootsuite to schedule posts and monitor engagement. I also rely heavily on Google Analytics and SEMrush for deep-diving into our performance data and competitor research."
      },
      {
        id: "dm_10",
        question: "In your opinion, what is the most important trend in digital marketing right now?",
        sampleAnswer: "I believe the shift towards privacy and the 'cookieless' future is the most significant trend. It's forcing marketers to move away from third-party data and focus on building direct relationships with their customers through first-party data collection. This means creating more value-driven experiences that encourage users to share their information willingly."
      }
    ]
  },
  {
    id: "sales-executive",
    title: "Sales Executive",
    icon: "Briefcase",
    description: "Questions on rejection handling, target pressure, and relationship building.",
    questions: [
      {
        id: "sl_1",
        question: "How do you handle repeated rejection during a difficult sales period?",
        sampleAnswer: "I maintain a positive mindset by viewing every 'no' as one step closer to a 'yes'. I take the time to analyze why a deal didn't close and look for ways to improve my approach. I also find it helpful to focus on the activity metrics I can control, like the number of calls made, rather than just the final outcome."
      },
      {
        id: "sl_2",
        question: "Describe a time you were under significant pressure to meet a sales target. How did you handle it?",
        sampleAnswer: "During a particularly slow quarter, I was behind on my targets with only two weeks left. I identified the most promising leads in my pipeline and focused all my efforts on providing them with additional value and addressing their final concerns. By being proactive and persistent, I was able to close three major deals and exceed my goal at the last minute."
      },
      {
        id: "sl_3",
        question: "What is your strategy for building long-term relationships with clients rather than just making a one-time sale?",
        sampleAnswer: "I focus on being a trusted advisor rather than just a salesperson. I take the time to deeply understand their business challenges and only recommend solutions that genuinely add value. I also make it a point to follow up regularly after the sale to ensure they are satisfied and to see if there are any other ways I can help them succeed."
      },
      {
        id: "sl_4",
        question: "How do you stay knowledgeable about your product and the competitive landscape?",
        sampleAnswer: "I dedicate time each week to study our product updates and attend internal training sessions. I also regularly monitor our competitors' websites and social media to see what new features or promotions they are offering. This allows me to better articulate our unique value proposition and handle objections more effectively during sales calls."
      },
      {
        id: "sl_5",
        question: "What is your approach to handling ethical dilemmas in sales, such as a client asking for something you can't deliver?",
        sampleAnswer: "I believe that honesty and transparency are essential for building long-term trust. If a client asks for something we can't provide, I am upfront about our limitations and try to offer a viable alternative or workaround. I would rather lose a single deal than damage my reputation or the company's integrity by making promises we can't keep."
      },
      {
        id: "sl_6",
        question: "How do you prioritize your leads to ensure you're spending your time most effectively?",
        sampleAnswer: "I use a lead scoring system based on factors like the prospect's industry, budget, and level of engagement. I focus my most intense efforts on 'hot' leads who have a clear need for our solution and the authority to make a purchase. For other leads, I use automated nurturing sequences to keep our brand top-of-mind until they are ready to move forward."
      },
      {
        id: "sl_7",
        question: "Describe your typical cold-calling or outreach process. What makes it successful?",
        sampleAnswer: "I start by doing thorough research on the prospect and their company so that I can personalize my message. I focus on a specific pain point they might be facing and offer a brief insight into how we've helped similar companies. My goal is always to start a conversation and add value, rather than just delivering a generic sales pitch."
      },
      {
        id: "sl_8",
        question: "How do you handle a situation where a client is unhappy with the product after the sale?",
        sampleAnswer: "I take full ownership of the situation and listen empathetically to their concerns. I work closely with our customer success and technical teams to find a resolution as quickly as possible. By being responsive and transparent, I can often turn a negative experience into an opportunity to strengthen the relationship and show the client that we truly care about their success."
      },
      {
        id: "sl_9",
        question: "In your opinion, what is the most important skill for a successful sales executive?",
        sampleAnswer: "I believe active listening is the most critical skill. Too many salespeople focus on what they want to say next rather than truly hearing what the client is telling them. By listening carefully, you can uncover the client's real needs and tailor your pitch in a way that resonates with them, which is far more effective than any 'closing technique'."
      },
      {
        id: "sl_10",
        question: "How do you adapt your sales style when dealing with different types of personalities?",
        sampleAnswer: "I try to mirror the communication style of the person I'm talking to. If they are direct and data-driven, I get straight to the facts and figures. If they are more relationship-oriented, I spend more time building rapport and sharing success stories. Being adaptable allows me to build a connection with a wider range of people and makes my message more persuasive."
      }
    ]
  },
  {
    id: "customer-support",
    title: "Customer Support",
    icon: "HeadphonesIcon",
    description: "Questions on empathy, handling anger, and escalation decisions.",
    questions: [
      {
        id: "cs_1",
        question: "How do you maintain empathy and patience when dealing with a frustrated or angry customer?",
        sampleAnswer: "I remind myself that the customer's anger is usually directed at the situation, not at me personally. I listen actively and acknowledge their frustration with phrases like 'I understand why that would be upsetting'. By staying calm and showing genuine empathy, I can often de-escalate the tension and focus on finding a solution together."
      },
      {
        id: "cs_2",
        question: "Describe a time you had to handle an issue you didn't immediately know the answer to.",
        sampleAnswer: "I once encountered a very technical bug that I hadn't seen before. I told the customer honestly that I needed to consult with our engineering team to provide an accurate answer. I gave them a clear timeline for when they could expect an update and followed up promptly once I had the information. They appreciated the transparency and the fact that I didn't try to guess the answer."
      },
      {
        id: "cs_3",
        question: "How do you decide when it's appropriate to escalate a customer issue to a manager or another department?",
        sampleAnswer: "I escalate when I've exhausted all the resources at my disposal and the issue still hasn't been resolved, or if it requires a high-level decision like a large refund or a contract change. I also escalate if the customer is becoming increasingly abusive despite my best efforts to help. My goal is always to get the issue resolved as efficiently as possible for the customer."
      },
      {
        id: "cs_4",
        question: "How do you handle multitasking during a busy shift with many incoming requests?",
        sampleAnswer: "I use a clear prioritization system, focusing on the most urgent or time-sensitive issues first. I make sure to set clear expectations with customers about response times and use 'quick replies' for common questions to save time. I also try to stay organized by taking brief notes on each case so I can quickly pick up where I left off when I return to it."
      },
      {
        id: "cs_5",
        question: "What is your approach to giving 'bad news' to a customer, such as a feature request being denied?",
        sampleAnswer: "I start by acknowledging the value of their request and explaining the 'why' behind the decision as transparently as possible. I focus on what we *can* do for them instead, such as suggesting a workaround or an alternative feature that might meet their needs. By framing the news positively and showing that we've carefully considered their input, I can maintain a positive relationship."
      },
      {
        id: "cs_6",
        question: "How do you stay motivated and positive when doing repetitive support tasks?",
        sampleAnswer: "I focus on the impact I'm having on the individual customer rather than the task itself. Each successful resolution is a small win that helps someone get back to their work or solve a problem. I also enjoy identifying patterns in support requests and suggesting ways to improve our documentation or product to reduce the need for those repetitive tasks in the future."
      },
      {
        id: "cs_7",
        question: "Describe a time you went 'above and beyond' for a customer. What was the outcome?",
        sampleAnswer: "A customer was facing a critical issue right before a major deadline. Even though it was the end of my shift, I stayed online to walk them through a complex workaround step-by-step. They were incredibly grateful and ended up writing a glowing review of our company, which not only helped the customer but also boosted our team's morale."
      },
      {
        id: "cs_8",
        question: "How do you ensure your communication is clear and easy to understand for customers with varying technical levels?",
        sampleAnswer: "I avoid technical jargon and use simple, everyday language as much as possible. I also use numbered lists or bullet points for multi-step instructions and include screenshots or short videos for visual clarity. I find it helpful to ask the customer if the explanation makes sense and to encourage them to ask questions if anything is unclear."
      },
      {
        id: "cs_9",
        question: "What do you think is the most important quality for a customer support representative, and why?",
        sampleAnswer: "I believe resilience is the most important quality. Support work can be emotionally demanding, especially when dealing with difficult customers or complex issues. Being able to bounce back from a tough interaction and stay positive for the next customer is essential for maintaining a high level of service throughout the day."
      },
      {
        id: "cs_10",
        question: "How do you handle a situation where a customer is asking for a refund that is against company policy?",
        sampleAnswer: "I start by empathizing with their situation and explaining the policy clearly and professionally. I look for alternative ways to make it right, such as offering a credit for future use or a free month of service. If they still aren't satisfied, I politely offer to escalate the request to my manager for a final review, ensuring the customer feels heard and respected."
      }
    ]
  },
  {
    id: "hr-executive",
    title: "HR Executive",
    icon: "Users",
    description: "Questions on confidentiality, conflict mediation, and recruitment bias.",
    questions: [
      {
        id: "hr_ex_1",
        question: "How do you handle sensitive or confidential information about employees in your day-to-day work?",
        sampleAnswer: "I treat all employee data with the utmost discretion and strictly follow our company's data privacy policies. I ensure that confidential conversations happen in private spaces and that digital records are properly secured. I understand that maintaining confidentiality is fundamental to building trust between the HR department and the rest of the organization."
      },
      {
        id: "hr_ex_2",
        question: "Describe a time you had to mediate a conflict between two employees. What was your approach?",
        sampleAnswer: "I met with each employee individually first to hear their perspective without judgment. I then brought them together for a facilitated discussion where I encouraged them to listen to each other and focus on finding a mutually agreeable solution. By remaining neutral and focusing on the underlying issues, we were able to resolve the conflict and improve their working relationship."
      },
      {
        id: "hr_ex_3",
        question: "How do you ensure that your recruitment process is as free from unconscious bias as possible?",
        sampleAnswer: "I advocate for using structured interviews with a standardized set of questions for all candidates. I also encourage the use of 'blind' resume reviews where names and other identifying information are removed to focus purely on skills and experience. Additionally, I participate in regular bias training and encourage our hiring managers to do the same."
      },
      {
        id: "hr_ex_4",
        question: "What is your strategy for maintaining a positive company culture during a period of rapid growth or change?",
        sampleAnswer: "I focus on transparent and frequent communication to keep employees informed and engaged. I also prioritize culture-building activities like regular team-building events and recognition programs that celebrate our core values. By being proactive and listening to employee feedback, we can ensure that our culture evolves in a way that remains true to our identity."
      },
      {
        id: "hr_ex_5",
        question: "How do you handle a situation where an employee brings a serious grievance to you about their manager?",
        sampleAnswer: "I take every grievance seriously and conduct a thorough and objective investigation. I document all the facts and ensure that the employee feels safe and supported throughout the process. I work closely with senior leadership to determine the appropriate course of action, ensuring that our response is fair, consistent, and in line with our company policies."
      },
      {
        id: "hr_ex_6",
        question: "What is your approach to managing the performance review process to make it meaningful for both managers and employees?",
        sampleAnswer: "I encourage a culture of continuous feedback rather than just relying on a single annual review. I provide training for managers on how to have constructive and goal-oriented conversations. I also ensure that the process is focused on growth and development, with clear, actionable steps for improvement and recognition for successes along the way."
      },
      {
        id: "hr_ex_7",
        question: "How do you stay updated with the latest labor laws and HR best practices?",
        sampleAnswer: "I'm a member of professional organizations like SHRM and regularly attend HR conferences and webinars. I also subscribe to several HR-focused newsletters and legal updates to ensure our company policies remain compliant with the latest regulations. Networking with other HR professionals is another valuable way I stay informed about emerging trends and challenges."
      },
      {
        id: "hr_ex_8",
        question: "Describe a time you had to implement a new HR policy that was met with resistance. How did you handle it?",
        sampleAnswer: "I started by explaining the 'why' behind the policy and how it would ultimately benefit the employees and the organization. I held open forums where people could ask questions and share their concerns, and I made sure to address each point thoughtfully. By being transparent and involving employees in the process, I was able to build buy-in and ensure a smoother implementation."
      },
      {
        id: "hr_ex_9",
        question: "In your opinion, what is the most important role that HR plays in a modern organization?",
        sampleAnswer: "I believe HR's most important role is to be a strategic partner that aligns the needs of the business with the needs of the people. It's about creating an environment where employees can do their best work and feel valued, while also ensuring the company has the talent and culture it needs to achieve its long-term goals. We are the bridge that makes both possible."
      },
      {
        id: "hr_ex_10",
        question: "How do you approach the task of offboarding an employee to ensure it's a positive and professional experience?",
        sampleAnswer: "I treat the offboarding process with the same level of care as onboarding. I conduct thorough exit interviews to gather honest feedback on their experience with the company. I also ensure that all administrative tasks are handled smoothly and that the employee leaves feeling respected and valued for their contributions, regardless of the reason for their departure."
      }
    ]
  },
  {
    id: "business-analyst",
    title: "Business Analyst",
    icon: "ClipboardList",
    description: "Questions on requirements gathering, stakeholder alignment, and change management.",
    questions: [
      {
        id: "ba_1",
        question: "How do you ensure you've gathered all the necessary requirements from stakeholders for a new project?",
        sampleAnswer: "I use a variety of techniques, such as one-on-one interviews, workshops, and observation of existing workflows. I also create detailed 'use cases' and process maps to help stakeholders visualize the final outcome and identify any missing pieces. I then document everything clearly and get formal sign-off to ensure everyone is on the same page before development begins."
      },
      {
        id: "ba_2",
        question: "Describe a time you had to manage conflicting requirements from different departments. How did you resolve it?",
        sampleAnswer: "I brought the key stakeholders together for a prioritization workshop where we evaluated each requirement against our overall business goals. By focusing on the expected impact and the available resources, we were able to reach a consensus on which features were truly essential for the initial launch and which could be deferred to a later phase."
      },
      {
        id: "ba_3",
        question: "How do you handle a situation where a project's scope starts to 'creep' beyond the original agreement?",
        sampleAnswer: "I document the new requests and perform a 'gap analysis' to show how they would impact the project's timeline, budget, and resources. I then present this information to the project sponsors so they can make an informed decision about whether to increase the budget, extend the deadline, or stick to the original scope. This keeps the process transparent and prevents unpleasant surprises."
      },
      {
        id: "ba_4",
        question: "What is your approach to translating complex business needs into technical specifications for the development team?",
        sampleAnswer: "I focus on clearly defining the 'what' and the 'why' while leaving the 'how' to the technical experts. I use a combination of user stories, data flow diagrams, and wireframes to provide as much context as possible. I also make myself available throughout the development process to answer questions and ensure the final product meets the original business intent."
      },
      {
        id: "ba_5",
        question: "How do you approach change management when a new system or process is being introduced to the company?",
        sampleAnswer: "I start by identifying the groups that will be most affected and creating a clear communication plan to explain the benefits of the change. I also work with the training team to develop comprehensive guides and workshops. By being proactive and addressing people's concerns early, I can help reduce resistance and ensure a more successful adoption of the new system."
      },
      {
        id: "ba_6",
        question: "How do you stay informed about new business analysis methodologies and tools?",
        sampleAnswer: "I'm a regular reader of the IIBA (International Institute of Business Analysis) blog and participate in their local chapter meetings. I also take online courses on platforms like LinkedIn Learning to keep my skills in areas like data modeling and agile project management up-to-date. Experimenting with new software for prototyping and documentation is another way I stay current."
      },
      {
        id: "ba_7",
        question: "Describe a project where you had to work with a very ambiguous brief. How did you clarify the goals?",
        sampleAnswer: "I started by interviewing the project sponsor to understand their high-level vision and the problem they were trying to solve. I then conducted a series of 'discovery' workshops with potential users to uncover their daily pain points. This helped me turn the vague brief into a set of clear, measurable objectives that the whole team could get behind."
      },
      {
        id: "ba_8",
        question: "How do you prioritize multiple tasks and projects with competing deadlines?",
        sampleAnswer: "I use a prioritization matrix that evaluates each task based on its strategic importance and its urgency. I also consider the dependencies between different tasks to ensure that I'm not creating bottlenecks for others. I communicate regularly with my manager and stakeholders about my progress and any potential risks to the timeline."
      },
      {
        id: "ba_9",
        question: "In your opinion, what is the most important skill for a successful Business Analyst?",
        sampleAnswer: "I believe the ability to facilitate communication between different groups of people is the most critical skill. A BA must be able to listen deeply to business users and then 'translate' those needs into a language that developers can understand, and vice versa. It's about building a shared understanding that is the foundation for any successful project."
      },
      {
        id: "ba_10",
        question: "How do you measure the success of a project once it has been completed?",
        sampleAnswer: "I look back at the original business case and evaluate whether we've achieved the key performance indicators (KPIs) we set at the beginning, such as cost savings or increased efficiency. I also conduct post-implementation reviews with both the users and the project team to gather feedback on what went well and what could be improved for next time."
      }
    ]
  }
];
