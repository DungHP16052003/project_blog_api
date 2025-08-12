module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define(
    "User",
    {
      first_name: {
        type: DataTypes.STRING(50),
        defaultValue: null,
      },
      last_name: {
        type: DataTypes.STRING(50),
        defaultValue: null,
      },
      email: {
        type: DataTypes.STRING(50),
        unique: true,
        defaultValue: null,
      },
      password: {
        type: DataTypes.STRING(255),
        defaultValue: null,
      },
      two_factor_enabled: {
        type: DataTypes.TINYINT(1),
        defaultValue: 0,
      },
      two_factor_secret: {
        type: DataTypes.STRING(50),
        defaultValue: null,
      },
      username: {
        type: DataTypes.STRING(50),
        unique: true,
        defaultValue: null,
      },
      avatar: {
        type: DataTypes.STRING(255),
        defaultValue: null,
      },
      title: {
        type: DataTypes.STRING(100),
        defaultValue: null,
      },
      about: {
        type: DataTypes.TEXT,
        defaultValue: null,
      },
      posts_count: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      followers_count: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      following_count: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      likes_count: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      address: {
        type: DataTypes.TEXT,
        defaultValue: null,
      },
      website_url: {
        type: DataTypes.STRING(255),
        defaultValue: null,
      },
      twitter_url: {
        type: DataTypes.STRING(255),
        defaultValue: null,
      },
      github_url: {
        type: DataTypes.STRING(255),
        defaultValue: null,
      },
      linkedin_url: {
        type: DataTypes.STRING(255),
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
      tableName: "users",
      timestamps: true,
      underscored: true,
      charset: "utf8",
      collate: "utf8_general_ci",
      engine: "InnoDB",
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );
  User.associate = (db) => {
    User.hasMany(db.RefreshToken);
    User.belongsToMany(db.User, {
      through: "follows",
      as: "following",
      foreignKey: "following_id",
      otherKey: "followed_id",
    });

    User.belongsToMany(db.User, {
      through: "follows",
      as: "followers",
      foreignKey: "followed_id",
      otherKey: "following_id",
    });
    User.hasMany(db.Post, {
      as: "posts",
      foreignKey: "user_id",
    });
    User.hasMany(db.Comment, {
      as: "comments",
      foreignKey: "user_id",
    });
    User.hasMany(db.Like, {
      as: "likes",
      foreignKey: "user_id",
    });
    User.belongsToMany(db.Post, {
      through: "bookmarks",
      as: "bookmarkedPosts",
      foreignKey: "user_id",
      otherKey: "post_id",
    });
  };
  return User;
};
