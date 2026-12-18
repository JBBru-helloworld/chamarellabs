// Answers must stay true to how we actually work. Change them only when the practice changes.
export const faq = [
  {
    q: "Where does our client data go?",
    a: "Only to the model provider a workflow needs: Anthropic (Claude) or OpenAI, through their business APIs. Every identifier is masked inside your systems first, so the model reads about [PERSON_1], never your client.",
  },
  {
    q: "Does any of it leave Mauritius?",
    a: "The models run in data centres outside Mauritius, mainly in the United States. That is why masking comes first. We record each transfer and the safeguards around it, as the Data Protection Act 2017 requires, so your DPO has it on file.",
  },
  {
    q: "Will our data be used to train AI models?",
    a: "No. Neither Anthropic nor OpenAI trains on data sent through its business API by default, and we never do. Where the provider approves it, we also ask for zero data retention, so nothing is kept once the reply is sent.",
  },
  {
    q: "Do you keep copies of our documents?",
    a: "Only what a workflow needs, in systems you control or approve, for a period agreed in writing. The audit log stores the masked version of each step, so you can show it to an inspector without exposing a client.",
  },
  {
    q: "Who decides what the AI is allowed to do?",
    a: "Someone you choose on your team. The AI drafts, and nothing reaches a client or a record until that person approves it.",
  },
  {
    q: "Will you sign our NDA?",
    a: "Yes. We are glad to sign yours, or send ours, before the first call.",
  },
  {
    q: "What happens on the 20-minute review?",
    a: "You tell us how your team works today. We point to the one workflow where AI would save the most time and the one place it carries the most risk. You leave with both, whether or not we work together.",
  },
  {
    q: "Do we need technical staff?",
    a: "No. We set everything up inside the tools you already use and train the people who will approve its work. Your IT provider is welcome on every call.",
  },
];
