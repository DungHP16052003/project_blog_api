const QueueService = require("@/services/queue.service");

async function dispatch(type, payload) {
  const newQueue = {
    type,
    payload: payload,
  };

  await QueueService.create(newQueue);
}
module.exports = {
  dispatch,
};
