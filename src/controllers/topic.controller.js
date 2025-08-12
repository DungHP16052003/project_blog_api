const topicsService = require("@/services/topic.service");

const response = require("@/utils/response");
const throwError = require("@/utils/throwError");

exports.getList = async (req, res) => {
  const { page, limit } = req;
  const { items, total } = await topicsService.getAll(page, limit);
  res.paginate({ items, total });
};

exports.getBySlug = async (req, res) => {
  try {
    const topic = await topicsService.getBySlug(req.params.slug);
    response.success(res, 200, topic);
  } catch (error) {
    throwError(404, "Not Found.");
  }
};

exports.getPostsBySlug = async (req, res) => {
  try {
    const topic = await topicsService.getBySlug(req.params.slug);
    if (!topic) return throwError(404, "Topic not found");

    const posts = await topicsService.getPostsByTopicId(topic.id);

    response.success(res, 200, {
      topic,
      posts,
    });
  } catch (error) {
    console.error("Error fetching posts by slug:", error);
    response.error(res, 500, "Internal Server Error");
  }
};

exports.getOne = async (req, res) => {
  const topic = await topicsService.getById(req.params.id);
  if (!topic) throwError(404, "Not Found.");
  response.success(res, 201, topic);
};

exports.create = async (req, res) => {
  const topic = await topicsService.create(req.body);
  response.success(res, 201, topic);
};

exports.update = async (req, res) => {
  const topic = await topicsService.update(req.params.id, req.body);

  if (!topic) throwError(404, "Not Found.");

  response.success(res, 201, topic);
};

exports.destroy = async (req, res) => {
  const result = await topicsService.remove(req.params.id);

  if (!result) throwError(404, "Not Found.");

  response.success(res, 204);
};
