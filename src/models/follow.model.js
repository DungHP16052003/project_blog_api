module.exports = (sequelize, DataTypes) => {
  const Follow = sequelize.define(
    "Follow",
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      following_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      followed_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
    },
    {
      tableName: "follows",
      underscored: true,
      timestamps: true, // ✅ Tự động tạo created_at, updated_at
      indexes: [
        {
          unique: true,
          fields: ["following_id", "followed_id"], // Không cho follow trùng
        },
      ],
    }
  );

  // ✅ QUAN TRỌNG: Định nghĩa associations
  Follow.associate = function (models) {
    // Người đang follow
    Follow.belongsTo(models.User, {
      foreignKey: "following_id",
      as: "follower",
    });

    // Người được follow
    Follow.belongsTo(models.User, {
      foreignKey: "followed_id",
      as: "followed",
    });
  };

  return Follow;
};
