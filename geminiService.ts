// Temporary fix for Vercel deployment - AI disabled
export const getAIResponse = async (userMessage: string) => {
  console.log("AI Chat: User asked:", userMessage);
  
  // Provide helpful responses without AI API
  const lowerMsg = userMessage.toLowerCase();
  
  if (lowerMsg.includes('btu') || lowerMsg.includes('size') || lowerMsg.includes('room')) {
    return "For room sizing: Standard rooms need 600 BTU per sq meter, sunny rooms need 700 BTU per sq meter. Our experts at +265 999 051 513 can help calculate the perfect McCOY unit for your space.";
  }
  
  if (lowerMsg.includes('price') || lowerMsg.includes('cost')) {
    return "McCOY prices start from 2,995,000 MWK. View all models in our Shop section or WhatsApp us for a personalized quote at +265 999 051 513.";
  }
  
  if (lowerMsg.includes('install') || lowerMsg.includes('fitting')) {
    return "Professional installation is 150,000 MWK and includes a 1-year service warranty. Book installation in our Services section.";
  }
  
  if (lowerMsg.includes('repair') || lowerMsg.includes('emergency') || lowerMsg.includes('broken')) {
    return "Emergency repair service available! Base charge: 50,000 MWK + 35,000 MWK emergency fee. Call our Blantyre team immediately at +265 999 051 513.";
  }
  
  if (lowerMsg.includes('warranty') || lowerMsg.includes('guarantee')) {
    return "McCOY units come with 10-year compressor warranty and 5-year parts warranty. VIP maintenance is FREE for registered customers.";
  }
  
  if (lowerMsg.includes('showroom') || lowerMsg.includes('visit') || lowerMsg.includes('location')) {
    return "Visit our flagship showroom at Fatima Arcade, Haile Selassie Road, Blantyre. Open Mon-Sat, 8AM-6PM. Book a tour on our Home page.";
  }
  
  return "Thank you for your message! For immediate assistance with McCOY air conditioners, please:\n• Call our Blantyre office: +265 999 051 513\n• Use the WhatsApp button for quick chat\n• Visit our showroom at Fatima Arcade";
};
