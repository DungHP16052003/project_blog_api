// src/models/message.model.js
module.exports = (sequelize, DataTypes) => {
  const Message = sequelize.define(
    "Message",

    {
      user_id: {
        type: DataTypes.INTEGER({
          unsigned: true,
        }),
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      conversation_id: {
        type: DataTypes.INTEGER({
          unsigned: true,
        }),
        allowNull: false,
        references: {
          model: "conversations",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      type: {
        type: DataTypes.STRING(50),
        defaultValue: "text",
      },
      content: {
        type: DataTypes.TEXT,
        defaultValue: null,
      },
      deleted_at: {
        type: DataTypes.DATE,
        defaultValue: null,
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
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
        foreignKey: "user_id",
        as: "user",
      });
    }
  };

  return Message;
};
