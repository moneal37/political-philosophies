// The request a visitor gives their own AI to map their statement onto the topics (Compare page, "From your statement").
// Written by hand. compare.js appends the topics and positions from data/instrument.js, so they always match the site.
// The reply format here must match the parser in compare/compare.js (parseReply).
window.SITE_DATA = window.SITE_DATA || {};
window.SITE_DATA.comparePromptIntro = `I'd like your help comparing my political statement with historical figures on a website. The site uses a fixed list of topics, each with positions labeled (a) to (e). Please read my statement and say which position on each topic it supports.

Which statement to use: if we wrote my statement together earlier in this chat, use its final version. Otherwise I'll paste it after this message; wait for it before answering.

Rules:
1. Go only by what the statement says. Answer every topic the statement takes a view on, even if it uses different words from the topic or speaks to only part of its question. Write "none" only where the statement doesn't speak to the topic. Don't fill gaps from my general leanings, from what people with similar views usually think, or from anything else you know or assume about me. Some topics will be "none", and that's fine.
2. For each topic you answer, choose the one position closest to what the statement says. Add "also" positions only if the statement clearly accepts them too.
3. Back each answer with a quote: the exact words from the statement that the answer rests on, copied word for word, under 30 words. If no words in the statement support an answer, write "none" for that topic.
4. The letters only mark an order along each topic. None is better than another, so don't lean toward any of them.
5. Reply with the block below and nothing else, one line for every topic, in exactly this format, so I can paste it into the site:

COMPARE ANSWERS
T1: d | "exact words from the statement"
T2: c | also b | "exact words from the statement"
T3: none
(and so on for every topic)
END

The topics:`;
