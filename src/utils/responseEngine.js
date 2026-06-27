function getResponse(intent) {
  if (!intent) {
    return "🤔 Sorry, I couldn't understand that. Try asking me something about AI, Machine Learning, or type 'help'.";
  }

  const responses = intent.responses;

  const randomIndex = Math.floor(Math.random() * responses.length);

  return responses[randomIndex];
}

export default getResponse;