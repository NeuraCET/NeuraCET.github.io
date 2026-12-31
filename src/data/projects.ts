export const projects = [
  {
    id: 'arena',
    name: 'AI Arena',
    status: 'Exhibited · Drishti ’26',
    summary:
      'An audience picks a topic. Gemma and Qwen take opposing sides and debate it aloud over three rounds.',
    detail:
      'A Python controller manages turns and debate history. The prototype streams responses from locally hosted models through Ollama and uses Chatterbox Turbo to give each speaker a distinct voice.',
  },
  {
    id: 'rag',
    name: 'RAG Assistant',
    status: 'Exhibited · Drishti ’26',
    summary: 'A chatbot that looks up relevant material before answering a question.',
    detail:
      'The exhibit demonstrated retrieval-augmented generation. The assistant uses retrieved passages as context when composing its response.',
  },
  {
    id: 'assistant',
    name: 'CET AI Assistant',
    status: 'In development · CET AI',
    summary: 'Our long-term project to help students find answers across CET’s campus information.',
    detail:
      'The goal is to let students ask a question in everyday language and check the answer against the campus documents it comes from.',
  },
]
