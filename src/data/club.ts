export const portal = 'https://ai-activators.vercel.app/'
export const community = 'https://chat.whatsapp.com/IWeBmgpYMFb0ora3wfi2Dp?s=cl&p=a&ilr=1'
export const recruitment = { label: 'Technical recruitment opening soon', url: '/teams/#technical' }

export const leadership = [
  ['Akshay V Sarma', 'Chief Neuron'],
  ['Kailas Chandran MS', 'Neural Architect'],
  ['Madhav B', 'Joint Secretary'],
]
const amit = 'Amit A Chengode'
export const teams = [
  {
    id: 'cet-ai',
    name: 'CET AI',
    technical: true,
    description:
      'Build a campus assistant that can answer questions about CET. Work on document retrieval, test answers against their sources and design the interface students will use.',
    leads: ['S Kailas'],
    members: [] as string[],
  },
  {
    id: 'solutions',
    name: 'AI Solutions',
    technical: true,
    description:
      'Join a small project group to solve a real problem with AI. Interview the people facing it, build a prototype and test it with them.',
    leads: ['Nakul G'],
    members: [amit],
  },
  {
    id: 'coding',
    name: 'Competitive Coding',
    technical: true,
    description:
      'Train for programming contests, machine learning challenges and hackathons. Compare approaches and bring faster algorithms back to club projects.',
    leads: ['Joseph Jayan'],
    members: [],
  },
  {
    id: 'events',
    name: 'Events & Outreach',
    technical: false,
    description:
      'Bring the club to campus through workshops, exhibitions and live demos. Plan the event, reach students across branches and run the floor.',
    leads: ['Anjana George', 'Adithyan S M'],
    members: [
      'Aman A Chengode',
      'Fuad Fysal',
      'Pranav K U',
      'Muhammed Afreedi P P',
      'Adwaith K M',
      'Emil Vergis Mathew',
      'Agastya N Nair',
      'Gowtham Shankar P',
      'Bagyasree T Ravi',
      'Aadil Abdul Azeez',
      'Govindkrishna M H',
      'Fabio Victor Arackal',
      'Raystian D Silva',
      'Krishnajith Mohan',
      'Jobin J Mathew',
      'Aiswarya S',
    ],
  },
  {
    id: 'research',
    name: 'PR & Research',
    technical: false,
    description:
      'Investigate potential collaborations, follow developments in applied AI and communicate the club’s work to people beyond CET.',
    leads: ['Vishnusree N'],
    members: [
      'Trilokkrishnanant Sanjeev Nair',
      'Heera R Nair',
      'Gayathri Babu',
      'Nikhil Babu',
      'Adarsh K N',
      'S Sarvesh',
      'John Marin Babu',
      'Navneeth M Kumar',
      'Arjun Raveendranath',
      'Siddarth Narayan',
    ],
  },
  {
    id: 'media',
    name: 'Media & Design',
    technical: false,
    description:
      'Shape how NeuraCET looks across campus and online. Create visual identities, photograph events and turn demonstrations into stories people can share.',
    leads: ['Arun Krishna U', 'Sreesanth T'],
    members: [],
  },
]
export const committee = [
  ...teams.flatMap((team) =>
    team.leads.map((name) => [name, team.name + (team.leads.length > 1 ? ' Co-lead' : ' Lead')]),
  ),
  [amit, 'Content Lead'],
  ['Aavani S', 'Student Relations & Operations'],
  ['Nandhu Ramesh', 'Community Programs Lead'],
  ['Sanjay H', 'Documentation'],
]
export const memberCount = new Set([
  ...[...leadership, ...committee].map(([name]) => name),
  ...teams.flatMap((team) => team.members),
]).size
