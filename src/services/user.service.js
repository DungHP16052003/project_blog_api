const { User } = require("@/models/index");
const { where } = require("sequelize");

class UsersService {
  async getAll() {
    const users = await usersModel.findAll();
    return users;
  }
  async getOne(id) {
    const user = await usersModel.findById(id);
    return user;
  }
  async getEmailAndPassword(email, password) {
    const user = await usersModel.findByEmailAnhPassword(email, password);
    return user;
  }

  // async getUserById(id, currentUser = null) {
  //   try {
  //     const user = await User.findOne({
  //       where: {
  //         id, // 👈 đổi từ username → id
  //       },
  //       include: [
  //         {
  //           model: User,
  //           as: "followers",
  //           attributes: ["id"],
  //         },
  //       ],
  //     });

  //     if (!user) {
  //       throw new Error("User does not exist");
  //     }

  //     const followerIds = user?.followers.map((item) => item.id);

  //     const result = this.canUserViewProfile(currentUser, user, followerIds);

  //     if (!result.canView) {
  //       return {
  //         id: user.id,
  //         username: user.username,
  //         title: user.title,
  //         avatar: user.avatar,
  //         fullname: user.fullname,
  //         canView: false,
  //         type: result.type,
  //         follower_count: user.follower_count,
  //         following_count: user.following_count,
  //       };
  //     }

  //     return user;
  //   } catch (error) {
  //     throw error;
  //   }
  // }

  async checkFollowing(currentUser, userId) {
    if (!currentUser)
      throw new Error("you must be logged in to perform this check");
    const useFollows = await User.findAll({
      where: { id: userId },
      include: [
        {
          model: User,
          as: "followers",
          where: {
            id: currentUser.id,
          },
        },
      ],
    });
    if (useFollows.length === 0) return false;

    return true;
  }
  async create(data) {
    const user = await usersModel.create(data);
    return user;
  }

  async update(id, data) {
    const user = await usersModel.update(id, data);
    return user;
  }

  async remove(id) {
    const user = await usersModel.remove(id);
    return user;
  }
}
module.exports = new UsersService();
