// Fixed ConversationsService
const { User, Message, Conversation, sequelize } = require("@/models/index");
const { where, Op } = require("sequelize");

class ConversationsService {
  async getAll(userId) {
    const conversation = await Conversation.findAll({
      where: {
        id: sequelize.literal(`(
          SELECT conversation_id
          FROM user_conversation
          WHERE user_id = ${userId}
          )`),
      },
      include: [
        {
          model: User,
          as: "participants",
          through: { attributes: [] }, // Fixed: "throught" -> "through"
          attributes: ["id", "username", "avatar"],
        },
        {
          model: Message,
          as: "messages",
          limit: 1,
          order: [["created_at", "DESC"]], // Fixed: "create_at" -> "created_at"
        },
      ],
      order: [["last_message_at", "DESC"]],
    });

    const formatted = conversation.map((conv) => {
      const other = conv.participants.find((u) => u.id !== userId);
      const last = conv.messages?.[0];
      return {
        id: conv.id,
        participant: other || null, // Fixed: "paparticipant" -> "participant"
        lastMessage: last // Fixed: "lasMessage" -> "lastMessage"
          ? {
              content: last.content,
              timestamp: last.created_at, // Fixed: "timnestamp" -> "timestamp" and "create_at" -> "created_at"
              senderId: last.sender_id,
            }
          : null,
        participants: conv.participants, // Fixed: "paparticipants" -> "participants"
        name: conv.name,
      };
    });
    return formatted;
  }

  async getById(id) {
    const conversation = await Conversation.findOne({
      where: { id }, // Fixed: "Where" -> "where"
      include: {
        model: User,
        as: "participants",
        through: { attributes: [] },
        attributes: ["id", "username", "avatar"],
      },
    });
    return conversation;
  }

  async getByName(name) {
    const conversation = await Conversation.findOne({
      where: { name },
    });
    return conversation;
  }

  async create(data) {
    const conversation = await Conversation.create(data);
    return conversation;
  }

  async update(id, data) {
    const conversation = await Conversation.update(data, {
      where: { id },
    });
    return conversation;
  }

  async remove(id) {
    const conversation = await Conversation.destroy({ where: { id } });
    return conversation;
  }
}

module.exports = new ConversationsService();
