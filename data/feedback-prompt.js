// Hand-written (not generated): the optional feedback prompt shown on feedback/index.html.
// A person pastes it into the same chat after a Develop conversation. It asks for checkable facts about the
// conversation, never the person's political views and never the AI's verdict on itself.
window.SITE_DATA = window.SITE_DATA || {};
window.SITE_DATA.feedbackPrompt = `Please step out of the interviewer role for a moment. I'd like to send feedback on this interviewer to the person who made it, and I'd like your help writing a short note about how this conversation went.

Write the note from the conversation above, in plain text I can paste into a form, in about 250 words or fewer. Describe the conversation, not my views: don't restate, summarize or quote my political positions.

Cover these:
1. Length: roughly how many exchanges we had, and whether a finished statement was written.
2. Topics: which subjects came up, as short labels only (for example "taxes" or "free speech").
3. Corrections: each time I corrected or rejected one of your drafts, what kind of correction it was (for example too strong, wrong emphasis, or not what I meant), without the content.
4. Rule check: any place where you gave your own opinion, compared me with a person or movement, put a label on my views, or argued with me. Quote your own words briefly. If there were none, say so.
5. Friction: any place where I seemed frustrated or confused, asked you to move on, or skipped ahead, in a few words each.

Stick to what happened. If you're unsure about something, say so rather than guess, and don't add an overall rating of the conversation.

When the note is done, go back to being the interviewer in case I want to continue.`;
