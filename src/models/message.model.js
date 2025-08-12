// src/models/message.model.js
module.exports = (sequelize, DataTypes) => {
  const Message = sequelize.define(
    "Message",
    {
      content: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      conversation_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "conversations",
          key: "id",
        },
      },
      sender_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
      },
      message_type: {
        type: DataTypes.ENUM("text", "image", "file"),
        defaultValue: "text",
      },
      is_read: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      tableName: "messages",
      timestamps: true,
      underscored: true,
    }
  );

  Message.associate = (db) => {
    if (db.Conversation) {
      Message.belongsTo(db.Conversation, {
        foreignKey: "conversation_id",
        as: "conversation",
      });
    }

    if (db.User) {
      Message.belongsTo(db.User, {
        foreignKey: "sender_id",
        as: "sender",
      });
    }
  };

  return Message;
};
