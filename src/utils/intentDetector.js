import knowledgeBase from "../data/knowledgeBase";

function detectIntent(userMessage) {
  for (const item of knowledgeBase) {
    for (const keyword of item.keywords) {
      if (userMessage.includes(keyword)) {
        return item;
      }
    }
  }

  return null;
}

export default detectIntent;