export type Block =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'code'; text: string };

export type Post = {
  slug: string;
  title: string;
  summary: string;
  topic: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  image: string;
  alt: string;
  project: { name: string; href: string };
  body: Block[];
};

const h2 = (text: string): Block => ({ type: 'h2', text });
const p = (text: string): Block => ({ type: 'p', text });
const list = (...items: string[]): Block => ({ type: 'list', items });
const code = (text: string): Block => ({ type: 'code', text });

// Newest first. Add a post here and it appears on /blog, gets its own page and joins the sitemap.
export const posts: Post[] = [
  {
    slug: 'ai-assistant-that-asks-first',
    title: 'Building an AI assistant that asks before it acts',
    summary: 'How ASAR-AI lets a language model manage tasks, notes and classes without ever giving it permission to change them directly.',
    topic: 'AI agents', date: '2026-12-16',
    image: '/images/projects/asar-ai.webp', alt: 'ASAR-AI home screen',
    project: { name: 'ASAR-AI', href: 'https://github.com/asarali0073-rgb/ASAR-AI' },
    body: [
      p('ASAR-AI is a study companion I built with React Native and FastAPI. You can ask it about your classes, or tell it to add a task or a reminder. That second part raises a question: what happens when the model misunderstands you?'),
      p('A wrong answer in a chat is easy to ignore. A wrong reminder saved to your schedule is not. So the assistant never saves anything itself. It can only suggest.'),
      h2('Two kinds of tools'),
      p('The agent runs on LangGraph, and its tools fall into two groups:'),
      list('Read tools look things up: today’s schedule, pending tasks, free time between classes.', 'Propose tools suggest a change: a task, a note, a class or a reminder. They queue the suggestion and do nothing else.'),
      p('The read tools only see a snapshot that the app sends with the request. If the user has turned sharing off, the assistant is told so, and it asks them to turn it on if it needs the data.'),
      h2('Check everything twice'),
      p('On the backend, every suggestion must pass a Pydantic model. A class needs a weekday, a start and an end, and the end has to come after the start:'),
      code('if self.type == "add_class":\n    if self.weekday is None or not self.start or not self.end:\n        raise ValueError("a class needs weekday, start and end")\n    if _mins(self.end) <= _mins(self.start):\n        raise ValueError("end must be after start")'),
      p('The app then validates the suggestion again by itself, because it does not trust the backend. A reminder set in the past, for example, is rejected on the phone.'),
      h2('The user has the last word'),
      p('Only after both checks does the user see the suggestion, with a Confirm button. Each suggestion has its own ID, so confirming the same one twice does not save it twice. The app reports success only after the save has worked.'),
      h2('What I would take to the next project'),
      list('Give the model the smallest amount of power that still makes it useful.', 'Treat model output like user input: validate it before using it.', 'Make the assistant say “I suggested this”, never “I did this”, until it is true.')
    ]
  },
  {
    slug: 'detecting-car-network-attacks',
    title: 'Detecting attacks inside a car’s network with machine learning',
    summary: 'What 17.5 million CAN-bus frames taught me about messy labels, timing features and not trusting accuracy on its own.',
    topic: 'Machine learning', date: '2026-12-16',
    image: '/images/projects/can-ids.webp', alt: 'Heatmap of mean CAN payload byte values for each traffic class',
    project: { name: 'CAN Bus Intrusion Detection', href: 'https://github.com/asarali0073-rgb/CAN-dataset' },
    body: [
      p('The parts of a car talk to each other over a network called the CAN bus. If someone can inject messages into it, they can flood it or imitate a real part, such as the gear or RPM signal. In this project I trained models to tell injected messages from normal ones.'),
      p('The data came as five recordings with about 17.5 million messages, called frames. Four of them contain an attack: DoS, fuzzy, gear spoofing and RPM spoofing.'),
      h2('The labels were in the wrong column'),
      p('A CAN frame carries up to eight data bytes. When a frame had fewer, its row in the file was shorter, so the label slid left into a data column:'),
      code('02b0,5,ff,7f,00,05,49,R,,,'),
      p('This frame has five bytes, so the label R sits where the sixth byte should be. Reading the file in the obvious way would have mixed labels with data. The fix was to use the frame’s own length field to find the label, then fill the unused bytes with zero.'),
      h2('Timing says more than content'),
      p('Exploring the data showed that each attack has its own rhythm. DoS frames arrive extremely close together. Gear and RPM spoofing repeat one ID faster than the real part does. So I added two timing features:'),
      list('Time since the previous frame on the bus', 'Time since the previous frame with the same ID'),
      p('In my analysis, these separated attacks from normal traffic far better than the message content alone.'),
      h2('Being careful with a perfect score'),
      p('I compared eight algorithms on each attack. The best one scored 100% on the test split for all four, and that is a reason to ask questions, not to celebrate.'),
      p('About 87% of the raw data is normal traffic, so plain accuracy can hide a weak model. I trained on balanced samples, checked precision and recall, and removed duplicate rows so that the same frame could not appear in both training and test data. I also kept back the last 30% of the attack-free recording to measure false alarms.'),
      p('Even so, these attacks are very regular, and they come from one public dataset. The result shows that the detectors work on this data. It does not prove they would catch a new kind of attack in a different car, and testing that would be the natural next step.'),
      h2('What I learned'),
      list('Look at raw rows before writing any model code.', 'A feature that describes behaviour can beat a more complex algorithm.', 'The better the score looks, the harder you should check it.')
    ]
  },
  {
    slug: 'live-menu-updates-with-sse',
    title: 'Updating every restaurant screen live, without WebSockets',
    summary: 'Why KotliMenu uses Server-Sent Events and PostgreSQL to push new menus to displays the moment they are uploaded.',
    topic: 'Backend', date: '2026-12-16',
    image: '/images/projects/kotlimenu.webp', alt: 'KotliMenu admin login screen',
    project: { name: 'KotliMenu', href: 'https://github.com/asarali0073-rgb/kotlimenu' },
    body: [
      p('KotliMenu is a digital menu system I built as a cloud computing semester project. A restaurant uploads a menu image in the dashboard, and the screens on its wall should change straight away, with nobody pressing refresh.'),
      h2('The messages only go one way'),
      p('WebSockets are a common choice for live updates, but they are made for two-way conversation. A menu screen never needs to say anything back. It only listens.'),
      p('Server-Sent Events fit that better. It is a normal HTTP response that stays open while the server writes to it, and the browser reconnects by itself if the connection drops. One line tells it how many milliseconds to wait before trying again:'),
      code('res.write(\'retry: 3000\\n\\nevent: ready\\ndata: {}\\n\\n\');'),
      h2('Getting the news between services'),
      p('KotliMenu is split into four services: auth, restaurants, menus and notifications. The menu service knows when a menu changes, but the notification service holds the connections to the screens. They need a way to talk.'),
      p('I did not add a message broker for this. The project already used PostgreSQL, which has publish and subscribe built in through LISTEN and NOTIFY. The menu service publishes an event, the notification service hears it and passes it to the right restaurant’s screens.'),
      p('For quick local testing there is a second version of the same event bus that runs in memory, so the project starts with one command and no database.'),
      h2('Small details that matter'),
      list('Turn off buffering and compression along the way, or events get stuck before they reach the screen.', 'Send a small ping every 15 seconds so that idle connections stay open.', 'Reconnect automatically if the database connection drops.', 'Remove a screen from the list when it disconnects.'),
      h2('The trade-off'),
      p('NOTIFY does not store messages. If the notification service is offline when a menu changes, that event is missed. For a menu screen this is acceptable, because the current menu is always saved in the database and a page load shows it. For something like payments, I would choose a proper queue.'),
      p('The lesson for me was to look at what the project already has before adding something new to it.')
    ]
  }
];

export const getPost = (slug: string) => posts.find(x => x.slug === slug);

export const readingTime = (post: Post) => {
  const words = post.body.flatMap(b => (b.type === 'list' ? b.items : [b.text])).join(' ').split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
};

export const formatDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
