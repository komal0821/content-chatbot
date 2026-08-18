import { GridFSBucket, ObjectId } from "mongodb";
import clientPromise from "./mongodb";

async function getBucket() {
  const client = await clientPromise;
  return new GridFSBucket(client.db(), { bucketName: "photos" });
}

export async function storePhoto(buffer: Buffer, filename: string, contentType: string): Promise<ObjectId> {
  const bucket = await getBucket();
  const uploadStream = bucket.openUploadStream(filename, { contentType });

  return new Promise((resolve, reject) => {
    uploadStream.on("error", reject);
    uploadStream.on("finish", () => resolve(uploadStream.id as ObjectId));
    uploadStream.end(buffer);
  });
}

export async function readPhoto(id: ObjectId): Promise<{ buffer: Buffer; contentType: string } | null> {
  const bucket = await getBucket();
  const files = await bucket.find({ _id: id }).toArray();
  if (files.length === 0) return null;

  const chunks: Buffer[] = [];
  const downloadStream = bucket.openDownloadStream(id);

  return new Promise((resolve, reject) => {
    downloadStream.on("data", (chunk) => chunks.push(chunk));
    downloadStream.on("error", reject);
    downloadStream.on("end", () =>
      resolve({ buffer: Buffer.concat(chunks), contentType: files[0].contentType ?? "application/octet-stream" })
    );
  });
}
