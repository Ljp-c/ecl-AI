const cloud = require('wx-server-sdk');
const axios = require('axios');

cloud.init();

exports.main = async (event, context) => {
  const { userId, message, conversationId, modelType } = event;

  try {
    // Call the AI model API
    const apiKey = process.env.AI_API_KEY;
    const apiUrl = process.env.AI_API_URL;
    const response = await axios.post(apiUrl, {
      model: modelType,
      prompt: message,
    }, {
      headers: { Authorization: `Bearer ${apiKey}` },
    });

    const aiReply = response.data.reply;

    // Save conversation to the database
    const db = cloud.database();
    const conversationRecord = {
      userId,
      conversationId: conversationId || `${userId}_${Date.now()}`,
      userMessage: message,
      aiReply,
      timestamp: new Date(),
    };
    await db.collection('ai_conversations').add({ data: conversationRecord });

    return {
      code: 200,
      message: 'AI response retrieved successfully',
      data: {
        conversationId: conversationRecord.conversationId,
        reply: aiReply,
      },
    };
  } catch (error) {
    console.error('AI model call error:', error);
    return {
      code: 500,
      message: 'Failed to call AI model',
      data: null,
    };
  }
};
