import cleanInput from "./inputCleaner";
import detectIntent from "./intentDetector";
import getResponse from "./responseEngine";

function chatbot(userMessage) {
  const cleanedMessage = cleanInput(userMessage);

  const intent = detectIntent(cleanedMessage);

  return getResponse(intent);
}

export default chatbot;