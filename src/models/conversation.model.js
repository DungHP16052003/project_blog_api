const { PassThrough } = require("nodemailer/lib/xoauth2");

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
    Conversation.belongsToMany(db.User, {
      through: "user_conversation",
      foreignKey: "conversation_id",
      otherKey: "user_id",
      as: "participants",
    });
    Conversation.hasMany(db.Message, {
      foreignKey: "conversation_id",
      as: "messages",
    });
  };

  return Conversation;
};
