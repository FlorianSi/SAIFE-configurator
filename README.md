# SAIFE Configurator (Safe AI Framework for Education)

**SAIFE** stands for **Safe AI Framework for Education**. The main purpose of all SAIFE tools is to safely unlock the potential of artificial intelligence in schools and classrooms by bridging pedagogical freedom with strict safety guardrails.

**Problem:** Deploying generic AI chatbots in classrooms exposes students to severe risks: cognitive offloading (ghostwriting), age-inappropriate language, and psychological threats like parasocial bonding or unhandled mental health crises. Additionally, standard AI tools typically violate strict data protection laws (GDPR/DSGVO) and child protection regulations (especially in Europe/Germany) by storing and tracking student data.

**Solution:** The [SAIFE Configurator](https://saife-configurator.vercel.app/) generates specialized, curriculum-aligned system prompts that aim to transform standard Large Language Models (LLMs) into safety-focused, Socratic learning companions.

**Outcome:** A highly specialized AI tutor prompt. The model is given strong probabilistic guidelines to act as a Socratic guide (refusing ghostwriting), reject emotional bonding, and attempt to halt dialogue during psychological crises to refer students to official helplines. The configurator itself runs entirely locally within the browser with zero data transmission.

<img width="900" alt="SAIFE-Screen" src="https://github.com/user-attachments/assets/1b4bb681-12f4-489f-94cc-d731810da8e8" />

---

## What does this tool do?

The SAIFE Configurator is an open-source web application designed to generate specialized system prompts for AI-supported learning companions (chatbots) in educational contexts. 

The generated guidelines strictly instruct the underlying Large Language Model (LLM) to:
* **Prevent Ghostwriting:** The AI is instructed to not solve homework completely. Instead, it acts as a Socratic tutor, guiding students to find the answers themselves.
* **Maintain the Curriculum:** Distractions and off-topic conversations are intercepted through a "Gentle Redirecting Protocol".
* **Communicate Age-Appropriately:** Sentence structure, vocabulary, and didactic operators are dynamically adjusted to the selected grade level (e.g., plain language for primary schools).
* **Provide Crisis Fallbacks:** The prompts include embedded crisis intervention guidelines for psychological emergencies (e.g., severe exam stress).

---

## Safety, Data Protection & Regulatory Compliance

Deploying AI systems in European and German educational environments requires adhering to strict legal frameworks and addressing psychological safety concerns. The SAIFE Configurator addresses these challenges through both its software architecture and the generated system instructions:

### 1. Data Privacy & GDPR (DSGVO) Considerations
* **The Concern:** Under Article 8 of the GDPR, processing children's personal data requires strict parental consent and high security. Standard AI integrations often log student prompts, chat histories, and metadata on remote servers.
* **The SAIFE Approach:** 
  * **Zero-Retention Client-Side Architecture:** The configurator itself is a static Single-Page Application (SPA) that runs entirely in the user's web browser. It does not transmit, store, or log any configuration or prompt data.
  * **Important Platform Warning:** A system prompt *cannot* physically prevent a cloud AI provider (like OpenAI or Anthropic) from storing chat data. To ensure GDPR compliance, schools **must** deploy the generated prompt within a closed, GDPR-compliant platform (e.g., via a Data Processing Agreement / AVV, zero-retention enterprise API environments, or local models).

### 2. EU AI Act Alignment
* **The Concern:** The EU AI Act classifies AI systems used in education and vocational training as **High-Risk AI Systems** due to their potential to influence children's cognitive development.
* **The SAIFE Approach:** The generated prompts enforce strict role boundaries and bias mitigations, helping schools configure underlying models to *align* with the pedagogical guardrails of high-risk compliance frameworks. **Note:** A system prompt alone is only a supplementary pedagogical measure and does not fulfill technical compliance requirements (such as risk management, logging, or human oversight). It is not a plug-and-play compliance solution.

### 3. Psychological Safety & Preventing Parasocial Bonding
* **The Concern:** Children are susceptible to forming emotional attachments (parasocial bonding) to AI systems that simulate feelings or friendship.
* **The SAIFE Approach:** The prompts mandate complete transparency about machine identity. The AI must declare it is a software system and avoid emotional bonding language.

### 4. Crisis Intervention & Psychological Emergencies
* **The Concern:** Students experiencing severe stress or distress might express self-harm thoughts to an AI chatbot.
* **The SAIFE Approach:** The generated prompt contains a strong fallback instruction. If the bot detects signs of self-harm, it is instructed to halt the educational dialogue and refer to regional emergency contacts. **Disclaimer:** LLMs are probabilistic and may miss subtle signals. This is a best-effort filter, not a reliable medical or therapeutic safeguard.

---

## ⚠️ Important Limitations
* **Probabilistic Nature:** LLMs do not follow instructions deterministically. The same prompt can yield different behaviors depending on the model (e.g., GPT-4 vs. Claude 3.5 Sonnet vs. Llama 3) and the conversation context.
* **No Classroom Testing Yet:** The generated configurations have currently only been verified via manual chat session testing. Classroom-level testing has not yet been conducted. This tool provides a starting point for educators, not a foolproof safety guarantee.

---

## Scientific Basis & Methodology

The configuration of the SAIFE Framework is grounded in an analysis of pedagogical and cognitive psychology research. The prompt architecture is based on the following concepts:

* **Cognitive Load Theory:** Avoiding the overload of working memory by limiting sentence length and abstraction based on age.
* **Socratic Method:** Preventing "cognitive offloading" (the blind copying of AI answers) through process-oriented counter-questions.
* **Zone of Proximal Development:** The AI acts as an adaptive scaffold exactly at the edge of the student's current learning level.
* **European & German Curricula:** Direct integration of GDPR guidelines, the EU AI Act, and state-specific curricula (e.g., the media competence framework of NRW and KMK standards).

A selected list of references and literature (including scientific papers, policy guidelines, and journalistic reports) is transparently documented and linked in the [SOURCES.md](SOURCES.md) file within this repository.

---

## Development & Transparency

This project was developed using an AI-assisted workflow. While the UX/UI design and the overall architectural decisions were human-developed, the underlying code implementation, the literature research of educational papers, and the abstraction of psychological findings into deterministic prompt engineering rules were created with extensive assistance from artificial intelligence. 

This transparent approach aims to demonstrate how AI systems can be leveraged to build safer and more ethical tools for the educational sector.

---

## Intention & Support for Teachers

This project was created with the sincere intention of supporting educators. Manually configuring an AI chatbot to be structurally aligned, pedagogically effective, and compliance-oriented is an incredibly complex task, requiring expertise in prompt engineering, child psychology, and GDPR guidelines. By automated generation of structured, curriculum-aligned system prompts, this tool aims to alleviate this technical burden, helping teachers take the first steps toward deploying safety-focused AI companions in their classrooms with confidence and ease.


---

## Technology & Privacy

* **Frontend:** React 19, Vite, Vanilla CSS.
* **Architecture:** Pure Single-Page Application (SPA). All configurations and prompts are processed 100% locally within the user's browser. There is no backend, no data transmission, and no user tracking. This local architecture avoids gathering any user data, making it a privacy-friendly tool for generating prompts.

---

## License

This project is released under the [MIT License](LICENSE). 
This permissive open-source license allows for free use, modification, distribution, and commercial integration. See the `LICENSE` file for full details.
