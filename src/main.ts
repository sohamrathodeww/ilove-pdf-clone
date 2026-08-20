import { createdDocumentId, createFileSizeBytes, createJobId, DocumentId, JobId } from "./domain/types/primitives.js";

function processConversionJob(jobId: JobId, docId: DocumentId): void {
    console.log(`Processing Job [${jobId}] for Document [${docId}]....`);
}

const validJob = createJobId("job_1234");
const validDoc = createdDocumentId("doc_1234");
const validSize = createFileSizeBytes(1048576);

processConversionJob(validJob, validDoc);
console.log(`Configured payload size : ${validSize} bytes`);