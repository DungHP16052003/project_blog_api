const { Topic, Conversation } = require("@/models/index");
const { where, Op } = require("sequelize");

class ConversationsService {
  async getAll() {
    const conversation = await Conversation.findAll();
    return conversation ;
  }

  async getById(id) {
    const conversation = await Conversation.findOne({ Where: { id }, include: Topic });
    return conversation;
  }

  async getByName(name) {
    const conversation = await Conversation.findOne({
      where: {name}
    })
    return conversation;
  }

  async create(data) {
    const conversation = await Conversation.create(data);
    return conversation;
  }

  async update(id, data) {
    const conversation = await Conversation.update(data, {
      where: {
        id,
      },
    });
    return conversation;
  }

  async remove(id) {
    const conversation = await Conversation.destroy({ where: { id } });
    return conversation;
  }
}

module.exports = new ConversationsService();
