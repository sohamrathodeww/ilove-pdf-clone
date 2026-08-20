export type Brand<K, T> = K & { readonly __brand: T};

export type DocumentId = Brand<string, 'DocumentId'>;
export type JobId = Brand<string, 'JobId'>;
export type UserId = Brand<string, 'UserId'>;

export type FileSizeBytes = Brand<number, 'FileSizeBytes'>;

export const createdDocumentId = (rawId: string): DocumentId => {
    if(!rawId || rawId.trim().length === 0) {
        throw new Error('Document ID cannot be empty');
    }
    return rawId as DocumentId;
}

export const createJobId = (rawId: string) : JobId => {
    if(!rawId.startsWith('job_')) {
        throw new Error(`Invalid Job ID: Must start with prefix "job_"`);
    }
    return rawId as JobId;
}

export const createFileSizeBytes = (bytes:number): FileSizeBytes  => {
    if(bytes < 0) {
        throw new Error(`File size cannot be negative`);
    }
    return bytes as FileSizeBytes;
}