# AI Lab Mini-Project Report

**Project Title:** McDonald's: Using Robots and Artificial Intelligence to Automate Processes, A Case Study and Simulation of Fast-Food AI Integration  
**Course:** Artificial Intelligence Laboratory  
**Submitted By:** Ziya Dias - 10239, Lir Dmonte - 10240  

## 1. Introduction
The matter of Artificial Intelligence as a practical application is examined in this project through the example of McDonald's, serving as a prime case study of a legacy corporation executing a massive digital transformation. In the highly competitive Quick Service Restaurant (QSR) industry, profit margins are incredibly thin, and success is dictated by operational speed, consistency, and customer volume. Following recent global economic shifts and labor shortages, automation has transitioned from a futuristic luxury to an absolute necessity. 

This project is broken down into a theoretical case study and a practical software implementation. The theoretical part analyzes the automation of fast-food processes to improve speed and efficiency, exploring how McDonald's uses AI for voice ordering, personalized digital menus, and predictive hardware maintenance. The practical part simulates this enterprise use-case. We have developed a comprehensive, interactive AI dashboard utilizing React, JavaScript, and native browser APIs to forecast kitchen equipment degradation and simulate the complexities of natural language processing in a drive-thru environment.

## 2. Part I: How McDonald's is Automating the Fast-Food Industry
The overarching mission statement of McDonald's regarding Artificial Intelligence is not to construct fully automated, human-less restaurants, but rather to augment staff capabilities, reduce cognitive load, and streamline bottleneck operations. To serve over 69 million customers daily across 100+ countries, McDonald's integrates AI into its operations in two highly visible directions:

1.  **Consumer Integration & Hyper-Personalization (Dynamic Yield):** McDonald's made a massive push into AI in 2019 by acquiring tech companies like Dynamic Yield (for over $300 million) and McD Tech Labs (formerly Apprente). Dynamic Yield’s machine learning algorithms act as a sophisticated recommendation engine for digital menu boards at drive-thrus and self-service kiosks. These systems dynamically alter the displayed menu based on real-time environmental factors such as local weather, time of day, current restaurant traffic, and trending items. This allows the AI to passively increase average ticket sizes through smart upselling without requiring a human cashier to remember to ask, "Would you like fries with that?"
2.  **Enterprise Empowerment & Operational Efficiency (Predictive Maintenance):** Behind the counter, McDonald's equips vital kitchen hardware—such as deep fryers, automated beverage dispensers, and their notoriously fragile ice cream machines—with Internet of Things (IoT) sensors. By continuously streaming telemetry data (temperature fluctuations, motor vibrations, energy consumption) to centralized cloud servers, AI models can monitor the physical health of the restaurant. This predictive maintenance infrastructure allows the AI to forecast hardware failures and automatically dispatch repair technicians before the equipment actually breaks down, thereby preventing costly operational downtime.

## 3. Part II: The IBM Partnership & AI Data Analysis Challenges
A cornerstone of McDonald's recent AI strategy was their ambitious partnership with IBM to fully automate drive-thru ordering using Automated Order Taker (AOT) voice AI. However, this initiative highlighted both the vast potential and the severe limitations of current NLP models when deployed in chaotic physical environments.

*   **Natural Language Processing (NLP) in the Wild:** The acoustic environment of a drive-thru is exceptionally hostile to AI. The system must filter out diesel engine noise, sirens, and passenger chatter while simultaneously parsing thick regional accents, colloquialisms, and sudden mid-sentence order changes. 
*   **Contextual Boundary Failures:** A critical technical hurdle encountered during the IBM trials was the AI's struggle with "contextual boundaries." When a customer ordered multiple complex items rapidly, the AI occasionally failed to logically group modifiers with their intended nouns. In one famous viral instance, the AI incorrectly applied a savory side item (bacon) as a modifier to a dessert item (ice cream). 
*   **Predictive Race Strategy & Iterative Learning:** Much like a Formula 1 team tweaking a race car, McDonald's uses a "test-and-learn" methodology. Because the AOT system struggled to achieve the required high-90s accuracy percentile without human intervention, McDonald's concluded the IBM partnership in 2024. However, rather than abandoning the concept, they have pivoted to a strategic partnership with Google Cloud, aiming to leverage vastly superior generative AI models and localized edge computing to solve the latency and accuracy issues in future iterations.

## 4. Part III: Miniproject Implementation, Simulating Fast-Food AI
In order to practically illustrate the ideas presented in the McDonald's case study, our group engineered a simulated AI dashboard. Our data pipeline consists of a live React frontend that models the three core pillars of McDonald's automation: Dynamic Yield recommendations, Voice AI parsing, and IoT predictive maintenance.

### 4.1. Project Objective
To architect a robust, web-based machine learning simulation that analyzes simulated environmental variables to drive menu recommendations, parses real-time text-to-speech voice orders using NLP rules, and monitors high-speed telemetry data from kitchen equipment to estimate hardware degradation.

### 4.2. Technology Stack
We selected the following modern technology stack to create a reproducible, highly interactive, and visually stunning application:
*   **JavaScript (ES6+):** The core high-level programming language used for handling asynchronous data streams, state management, and algorithmic logic.
*   **React & Vite:** React allows for a component-based architecture, ensuring that the Dynamic Yield, Voice AI, and IoT modules run concurrently without interfering with each other. Vite was used as the build tool for rapid hot-module replacement and deployment.
*   **Web Speech API:** To bypass the need for heavy Python backends or paid third-party APIs, we utilized the browser's native Web Speech API. This allows us to capture real-time microphone audio from the user and transcribe it into text for our NLP logic to process.
*   **Vanilla CSS (Glassmorphism):** To create an aesthetically pleasing, responsive, and premium user interface that mimics a futuristic enterprise dashboard.

### 4.3. Methodology & Workflow
Our simulation follows an effective software pipeline that closely mimics the actual data flow of McDonald's digital infrastructure:
1.  **Data Ingestion & Environmental Simulation (Dynamic Yield):** The application utilizes asynchronous JavaScript timers to generate shifting environmental variables (e.g., simulating a change from a "Cold Morning" to a "Hot Afternoon"). A localized decision-tree algorithm processes these variables and updates the digital menu board with mathematically optimized pairings.
2.  **NLP Parsing & Conversational Memory:** The Voice AI component actively listens to the user's microphone. The raw transcript is passed through a custom text-cleaning and feature-extraction script. We implemented conversational state memory, allowing the AI to ask confirmation questions (e.g., "Is that correct?") and wait for a "yes" or "no" boolean response. Furthermore, we intentionally programmed a regex-based contextual boundary failure to perfectly replicate the real-world IBM AOT error (ordering ice cream and bacon simultaneously forces the system to merge them).
3.  **Telemetry Processing & Feature Engineering:** To simulate the kitchen IoT, a `useEffect` hook acts as a continuous data stream, ticking every second to generate telemetry for "Fryer #2". We extract two key predictive features:
    *   **Oil Temperature:** Simulated thermal output (Target: 350°F).
    *   **Machine Vibration:** Simulated motor bearing wear measured in G-force.
4.  **Machine Learning Predictive Model:** The application utilizes a continuous threshold-monitoring algorithm. Every second, the system evaluates the incoming telemetry against predefined critical limits (Temperature > 370°F or Vibration > 0.8G). To demonstrate the system in action, we programmed a synthetic anomaly injection every 15 seconds. Once the threshold is breached, the system predicts an imminent mechanical failure and visually alters the dashboard state to dispatch a repair alert.

### 4.4. Results & Conclusion
This simulation successfully bridges the gap between high-level enterprise AI theory and practical software engineering. Although a multinational corporation like McDonald's relies on the massive computational power of Google Cloud to process billions of data points in real-time, our localized React simulation clearly demystifies the underlying logic of such systems. 

Through our Voice AI module, we practically demonstrated why rule-based NLP is highly susceptible to contextual boundary failures when faced with unpredictable human input. Through our IoT module, we visually proved that predictive maintenance algorithms are an essential safeguard for modern operational strategy, capable of saving millions of dollars in mechanical downtime. Ultimately, this project reinforces the concept that the future of enterprise AI lies in augmenting and supporting human workers through intelligent, data-driven software architecture.

## 5. References
1.  Marr, Bernard. *Artificial Intelligence in Practice: How 50 Successful Companies Used AI and Machine Learning to Solve Problems.* Wiley, 2019.
2.  React Documentation, *User Interface library in JavaScript*. Meta Open Source.
3.  Web Speech API Documentation, *SpeechRecognition Interface*. MDN Web Docs.
4.  Vite Documentation, *Next Generation Frontend Tooling*.
