export function getS3Client() {
  return {
    region: process.env.S3_REGION || "auto",
    endpoint: process.env.S3_ENDPOINT,
    bucket: process.env.S3_BUCKET_NAME
  };
}
