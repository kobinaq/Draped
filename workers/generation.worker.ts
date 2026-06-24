import type { GenerationJob } from "@/lib/queue/jobs";

const exampleJob: GenerationJob = {
  generationId: "gen_mock",
  userId: "user_mock",
  uploadId: "upl_mock"
};

console.log(`Generation worker scaffold ready for ${exampleJob.generationId}. Set REDIS_URL and add BullMQ to process real jobs.`);
