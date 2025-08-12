module.exports = (sequelize, DataTypes) => {
  const Comment = sequelize.define(
    "Comment",
    {
      user_id: {
        type: DataTypes.INTEGER({
          unsigned: true,
        }),
        allowNull: false,
        references: {
          model: "user",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      post_id: {
        type: DataTypes.INTEGER({
          unsigned: true,
        }),
        allowNull: false,
        references: {
          model: "posts",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      parent_id: {
        type: DataTypes.INTEGER({
          unsigned: true,
        }),
        defaultValue: null,
        references: {
          model: "comments",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      content: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      like_count: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      deleted_at: {
        type: DataTypes.DATE,
        defaultValue: null,
      },
    },
    {
      tableName: "comments",
      timestamps: true,
      underscored: true,
      charset: "utf8",
      collate: "utf8_general_ci",
      engine: "InnoDB",
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );
  Comment.associate = (db) => {
    Comment.belongsTo(db.Post, {
      foreignKey: "post_id",
      as: "posts",
    });
    Comment.belongsTo(db.User, {
      foreignKey: "user_id",
      as: "user",
    });
    Comment.hasMany(db.Like, {
      foreignKey: "likeable_id",
      constraints: false,
      scope: {
        likeable_type: "comment",
      },
      as: "likes",
    });
    Comment.hasMany(db.Comment, {
      foreignKey: "parent_id",
      as: "replies",
    });
  };
  return Comment;
};
