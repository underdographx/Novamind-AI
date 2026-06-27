import { fallbackResponses, knowledgeBase } from "./knowledgeBase.js";

export function cleanInput(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function findName(cleanedMessage) {
  const patterns = ["my name is ", "i am ", "i'm ", "call me "];
  const match = patterns.find((pattern) => cleanedMessage.includes(pattern));

  if (!match) return "";

  const name = cleanedMessage.split(match)[1]?.split(" ")[0] || "";
  return name ? name.charAt(0).toUpperCase() + name.slice(1) : "";
}

function chooseRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

export function getBotReply(message, memory = {}) {
  const cleanedMessage = cleanInput(message);
  const nextMemory = { ...memory };

  const detectedName = findName(cleanedMessage);
  if (detectedName) {
    nextMemory.name = detectedName;
  }

  let bestIntent = null;
  let bestScore = 0;

  knowledgeBase.forEach((item) => {
    let score = 0;

    item.keywords.forEach((keyword) => {
      const cleanKeyword = cleanInput(keyword);
      if (cleanedMessage === cleanKeyword) score += 8;
      if (cleanedMessage.includes(cleanKeyword)) score += cleanKeyword.split(" ").length + 2;
    });

    if (score > bestScore) {
      bestScore = score;
      bestIntent = item;
    }
  });

  if (!cleanedMessage) {
    return {
      reply: "Send me a question and I will try to match it with the best rule in my knowledge base.",
      intent: "empty",
      memory: nextMemory,
    };
  }

  if (bestIntent && bestScore >= 3) {
    let reply = chooseRandom(bestIntent.responses);
    const now = new Date();

    reply = reply
      .replace("{name}", nextMemory.name || "friend")
      .replace("{date}", now.toLocaleDateString())
      .replace("{time}", now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));

    return {
      reply,
      intent: bestIntent.intent,
      memory: nextMemory,
    };
  }

  return {
    reply: chooseRandom(fallbackResponses),
    intent: "fallback",
    memory: nextMemory,
  };
}
