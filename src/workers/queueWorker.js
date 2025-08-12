require("module-alias/register");
const moduleAlias = require("module-alias");
moduleAlias.addAlias("@", require("path").join(__dirname, "../..", "src"));
const QueueService = require("@/services/queue.service");
const sendVerifyEmailJob = require("@/jobs/sendVerifyEmailJob");

const handlers = {
  sendVerifyEmailJob,
};

async function jobProcess(job) {
  const handler = handlers[job.type];

  if (handler) {
    try {
      await QueueService.update(job.id, { status: "processing" });

      await handler(job);

      await QueueService.update(job.id, { status: "completed" });
    } catch (error) {
      await QueueService.update(job.id, { status: "reject" });
    }
  }
}

async function queueWorker() {
  while (true) {
    const jobs = await QueueService.findPendingJobs();

    for (let job of jobs) {
      await jobProcess(job);
    }
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
}

queueWorker();
