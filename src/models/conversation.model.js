// src/models/message.model.js
module.exports = (sequelize, DataTypes) => {
  const Conversation = sequelize.define(
    "Conversation",
    {
      name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      avatar: {
        type: DataTypes.STRING(255),
        defaultValue: null,
      },
      last_message_at: {
        type: DataTypes.DATE,
        allowNull: false,
      },
    },
    {
      tableName: "conversations",
      timestamps: true,
      underscored: true,
    }
  );

  Conversation.associate = (db) => {
    Conversation.belongsTo(db.User, {
      foreignKey: "created_at",
      as: "creator",
    });
    Conversation.hasMany(db.Message, {
      foreignKey: "conversation_id",
      as: "messages",
    });
  };

  return Conversation;
};
