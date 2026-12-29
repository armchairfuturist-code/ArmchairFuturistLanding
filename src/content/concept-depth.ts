/**
 * Long-form depth for the concept pages, in one place.
 *
 * Every concept page needs the same four blocks: a worked example, a table
 * that contrasts the failure with the fix, a method note, and sources. Keeping
 * the copy here rather than in six page files means the shape is defined once
 * and a page that is missing a block is missing a key, not a block of JSX.
 */

export interface DepthBlock {
  heading: string;
  paragraphs: string[];
}

export interface DepthTable {
  heading: string;
  intro?: string;
  columns: [string, string];
  rows: Array<{ left: string; right: string }>;
}

export interface DepthSource {
  title: string;
  href: string;
  note: string;
}

export interface ConceptDepth {
  worked?: DepthBlock;
  table?: DepthTable;
  method?: DepthBlock;
  sources: DepthSource[];
}

const AI_INDEX: DepthSource = {
  title: 'AI Index',
  href: 'https://hai.stanford.edu/ai-index',
  note: 'Stanford HAI. Capability and adoption figures behind this page.',
};

const NIST_RMF: DepthSource = {
  title: 'AI Risk Management Framework',
  href: 'https://www.nist.gov/itl/ai-risk-management-framework',
  note: 'NIST. Governance as named roles and documented responsibility: the argument here, in structural form.',
};

const WORKLAB: DepthSource = {
  title: 'Work Trend Index',
  href: 'https://www.microsoft.com/en-us/worklab/work-trend-index',
  note: 'Microsoft. How people adopt AI in organisations, and where change stalls.',
};

const LOST_MIDDLE: DepthSource = {
  title: 'Lost in the Middle: How Language Models Use Long Contexts',
  href: 'https://arxiv.org/abs/2307.03172',
  note: 'Liu et al., 2023. Models use the start and end of a long input better than the middle.',
};

const SYCOPHANCY: DepthSource = {
  title: 'Towards Understanding Sycophancy in Language Models',
  href: 'https://arxiv.org/abs/2310.13548',
  note: 'Sharma et al., 2023. Models agree with premises in the prompt. Wrong assumptions come back confirmed.',
};

export const CONCEPT_DEPTH: Record<string, ConceptDepth> = {
  'accountability-gap': {
    worked: {
      heading: 'The summary that landed in an inbox nobody opened',
      paragraphs: [
        'An operations lead at a 90-person distributor installed an agent to summarise support tickets each Friday. The summaries were accurate. They landed in a shared inbox. By week three nobody opened them. The team was back to the same three questions in a group chat.',
        'The fix took one line in a job description. The support lead had to bring one decision to Monday standup that the summary had changed: a price, a help article, a customer call. Once a decision hung on it, people read it.',
        'The agent never changed. Ownership did. Activity looked identical both months. That is why dashboards missed the gap.',
      ],
    },
    table: {
      heading: 'Where the gap shows up',
      intro: 'Each symptom reads as a tooling problem. Each cause is an ownership problem.',
      columns: ['Symptom', 'What is missing'],
      rows: [
        { left: 'Reports are accurate and unread', right: 'No decision is attached to the output' },
        { left: 'Usage is high and outcomes are flat', right: 'Nobody can name what should change as a result' },
        { left: 'A pilot wins its demo and stops', right: 'The owner of the result was never named' },
        { left: 'Every team runs its own assistant', right: 'No single place where outputs meet decisions' },
        { left: 'Someone leaves and the workflow dies', right: 'Accountability lived in a person, not a role' },
      ],
    },
    method: {
      heading: 'How I check for it',
      paragraphs: [
        'Three questions do the diagnostic. Who reads this, and on what day? What decision did it change last week? Who gets asked why it failed?',
        'If the first answer is a team, not a person, the gap is open. Shared ownership reads as ownership in meetings and as nobody in practice. If the third answer is a vendor, the gap is open too: who can change the process does not own the result.',
        'I run this before any rebuild. Twenty minutes. It usually saves a quarter of the work.',
      ],
    },
    sources: [NIST_RMF, AI_INDEX, WORKLAB],
  },

  'human-architect': {
    worked: {
      heading: 'The analyst who was already doing the job',
      paragraphs: [
        'A logistics firm spent two months hunting a Human Architect: senior, AI background, budget authority. The role stayed open. So did the gap.',
        'A senior analyst in operations already did the work. She had built the weekly exception report by hand for four years. She knew which discrepancies mattered. She rang the warehouse when numbers looked wrong. No AI in her title.',
        'The appointment took a conversation and new objectives: the exceptions the model surfaced, and what happened to each. Within a month, two recurring errors stopped.',
        'The firm searched for credentials. It needed an owner. She sat two desks away.',
      ],
    },
    table: {
      heading: 'What the role is, and what it is not',
      columns: ['Not this', 'This'],
      rows: [
        { left: 'A new VP hire with an AI title', right: 'An existing operator with cross-functional reach' },
        { left: 'A part-time champion with no authority', right: 'A named owner of one business outcome' },
        { left: 'The person who built the workflow', right: 'The person who judges whether it worked' },
        { left: 'A consultant who reports findings', right: 'An insider who can change the process' },
        { left: 'A custodian of the tool', right: 'A custodian of the result' },
      ],
    },
    method: {
      heading: 'How to test a candidate in one meeting',
      paragraphs: [
        'Ask for a number they do not trust, and what they did about it. Owners have one. They will name the lying report, who fixes it, and how long it takes.',
        'Then ask what they would stop if the model proved right. Owners name a process to retire. Enthusiasts name a tool to add.',
        'The role usually sits inside already. That is why searches outlast appointments.',
      ],
    },
    sources: [NIST_RMF, WORKLAB, AI_INDEX],
  },

  'pilot-itis': {
    worked: {
      heading: 'The pilot that won the demo and lost the budget',
      paragraphs: [
        'A professional services firm piloted proposal drafting for six weeks. Volunteers. Optional tool. Success meant faster drafts. Drafts were faster. The demo went well. Everyone agreed to continue.',
        'Nothing continued. Volunteers returned to their templates. The tool lapsed. Eighteen months later another team ran the same pilot with another vendor.',
        'The pilot proved the tool worked. Nobody designed the week after. No process changed. No owner was named. No manager had reason to enforce anything once novelty wore off.',
        'The second attempt started at the other end. One team, one owner, one process rewritten before the tool arrived, one number due by a named date. Worse demo. It survived a normal quarter.',
      ],
    },
    table: {
      heading: 'Two ways to design the same six weeks',
      columns: ['Pilot design', 'Production design'],
      rows: [
        { left: 'Volunteers opt in', right: 'One team is assigned and one manager owns the result' },
        { left: 'Success means the tool works', right: 'Success means a named number moves by a named date' },
        { left: 'The existing process stays intact', right: 'The process is redesigned before the tool arrives' },
        { left: 'The ending is a decision to continue', right: 'The ending is a handover to the people who keep it running' },
        { left: 'A demo makes the case', right: 'A normal quarter makes the case' },
      ],
    },
    method: {
      heading: 'Three questions before any pilot starts',
      paragraphs: [
        'Who owns the number, and will they be in the room at the end? Which process changes if this works, and who agreed? What happens the Monday after the pilot closes?',
        'Vague third answer? The pilot is a demo with a longer calendar. Demos convince. The week after is nobody\'s job.',
        'I ask before any vendor is chosen. Cheaper than the pilot.',
      ],
    },
    sources: [AI_INDEX, WORKLAB, NIST_RMF],
  },

  'psychology-led-adoption': {
    worked: {
      heading: 'The training session where everyone agreed',
      paragraphs: [
        'A hospital trust ran four AI workshops. High attendance. Polite questions. Useful, said the feedback. Six weeks later, two of forty attendees used anything.',
        'The workshop had taught prompts. The thing stopping people was not knowing how to write one. A senior nurse explained it in one sentence: if she used AI to draft a care note and it was wrong, her registration carried the consequence, not the tool\'s.',
        'That is fear of accountability, not a skills gap. Prompting practice cannot touch it. Behaviour changed with a written review rule, agreed by the clinical lead, and a named person for bad outputs.',
        'Round two kept the content and added the rule. Usage held. Training was never the problem.',
      ],
    },
    table: {
      heading: 'What people say, and what they mean',
      columns: ['What people say', 'What is usually underneath'],
      rows: [
        { left: 'I do not have time to learn this', right: 'If it goes wrong, the cost lands on me' },
        { left: 'It is not accurate enough for our work', right: 'Nobody has defined what accurate means here' },
        { left: 'We tried something like this before', right: 'The last attempt was announced and then abandoned' },
        { left: 'My team prefers the old way', right: 'The old way is what their appraisal measures' },
        { left: 'I will wait until it is ready', right: 'No one has said what ready looks like' },
      ],
    },
    method: {
      heading: 'How I find the real barrier',
      paragraphs: [
        'I ask what would have to be true to use this on real work tomorrow. The answer is rarely the tool. It is permission, review, consequence, or time.',
        'Then: what happened last time the organisation tried something new? That predicts this rollout better than any survey. People protect against what the last change cost them.',
        'Neither question is about technology. That is why technology-led rollouts miss.',
      ],
    },
    sources: [WORKLAB, AI_INDEX],
  },

  'results-thinkers': {
    worked: {
      heading: 'The finance manager who built her own',
      paragraphs: [
        'A finance manager asked for a tool to reconcile three exports before monthly close. Not on the roadmap. She built it in two evenings, checked it against two closed months by hand, then told her director.',
        'No early adopter: she had never used a chat assistant before that quarter. She had a recurring task, a number she distrusted, and permission to drop the manual version.',
        'Her director gave what the rollout had not: an hour a week and the right to call it official. Two managers copied her within a month. Unprompted.',
        'A year training the 95% got less than one person with a problem to solve.',
      ],
    },
    table: {
      heading: 'How to tell them apart',
      columns: ['Tool enthusiast', 'Results thinker'],
      rows: [
        { left: 'Asks what the tool can do', right: 'Asks what number needs to move' },
        { left: 'Tries everything that is announced', right: 'Ignores announcements and solves one recurring task' },
        { left: 'Shows you a clever prompt', right: 'Shows you a check against last month' },
        { left: 'Wants a licence for the team', right: 'Wants permission to stop the manual version' },
        { left: 'Stops when the novelty fades', right: 'Keeps going because the task is still there' },
      ],
    },
    method: {
      heading: 'How to find them in a week',
      paragraphs: [
        'Ask managers: who automated something unasked? The list is short and accurate. Nobody builds workarounds for problems they do not care about.',
        'Then check what happened to them. Told to stop, usually, or absorbed without recognition. Either answer predicts the next one.',
        'The intervention is not training. It is an hour a week, a named task, and the right to make it official.',
      ],
    },
    sources: [WORKLAB, AI_INDEX],
  },

  'the-install-trap': {
    worked: {
      heading: 'The agent that ran for six weeks',
      paragraphs: [
        'A founder installed a work agent in an afternoon. It read email, drafted replies, filed summaries. Six weeks of tidy output, every weekday.',
        'Nobody read the summaries. Drafts were rewritten from scratch; approving took as long as writing. The agent worked. Nothing changed a decision.',
        'The fix: one task, measurable end. Draft four supplier follow-ups each Monday from his hand-kept list. Leave them in drafts. A month of that saved ninety minutes a week. That was the point.',
        'Version one did more and was worth less. Installing was never hard. The trap closes after the agent starts.',
      ],
    },
    table: {
      heading: 'Installed, and working',
      columns: ['Installed', 'Working'],
      rows: [
        { left: 'The agent runs on a schedule', right: 'One named task has an owner and an end' },
        { left: 'Output exists in a folder', right: 'Output is read and acted on by a specific person' },
        { left: 'Success means no errors', right: 'Success means a number or a duration moved' },
        { left: 'The workflow stays as it was', right: 'The manual version is retired' },
        { left: 'Value is assumed', right: 'Value is measured for eight weeks' },
      ],
    },
    method: {
      heading: 'What to define before you install',
      paragraphs: [
        'Four things, one page: the task, who reads the output, what they do differently, the number that moves. Fourth blank? It is a hobby.',
        'Then decide what retires. An agent added to an old process doubles work while both run. That is why working agents get switched off.',
        'Long instructions hurt. Nine responsibilities get partly followed. Keep the task small enough to survive the model\'s attention.',
      ],
    },
    sources: [LOST_MIDDLE, AI_INDEX, WORKLAB],
  },
};

