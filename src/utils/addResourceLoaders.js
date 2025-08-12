const throwError = require("./throwError");

const models = {
  user: require("@/models/user.model"),
  post: require("@/models/post.model"),
};
function addResourceLoaders(router, params) {
  params.forEach((param) => {
    router.param(param, async (req, res, next, id) => {
      const resource = await models[param].findAll(id);
      if (!resource)
        throwError(`${param[0].toUpperCase() + param.slice(1)} not found`, 404);
      req[param] = resource;
      next();
    });
  });
}

module.exports = addResourceLoaders;
