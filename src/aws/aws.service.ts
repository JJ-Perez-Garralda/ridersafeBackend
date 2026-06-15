import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { v4 as uuidv4 } from 'uuid'; // I need to install uuid if not present, but Node crypto is safer if not available.
import * as crypto from 'crypto';

@Injectable()
export class AwsService {
    private s3Client: S3Client;
    private bucketName: string;

    constructor() {
        this.bucketName = process.env.AWS_S3_BUCKET_NAME || 'ridersafe-images';
        this.s3Client = new S3Client({
            region: process.env.AWS_REGION || 'us-east-1',
            credentials: {
                accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
                secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
                sessionToken: process.env.AWS_SESSION_TOKEN || '',
            },
        });
    }

    async uploadFile(file: Express.Multer.File, folder: string = 'Profile'): Promise<string> {
        try {
            // Generate a unique filename using crypto
            const uniqueSuffix = crypto.randomBytes(16).toString('hex');
            const ext = file.originalname.split('.').pop();
            const fileName = `${folder}/${uniqueSuffix}.${ext}`;

            const command = new PutObjectCommand({
                Bucket: this.bucketName,
                Key: fileName,
                Body: file.buffer,
                ContentType: file.mimetype,
                // ACL: 'public-read' // Only if the bucket allows public ACLs, if not rely on policy. AWS removed ACLs mostly.
            });

            await this.s3Client.send(command);

            // Return the public URL
            return `https://${this.bucketName}.s3.${process.env.AWS_REGION || 'us-east-1'}.amazonaws.com/${fileName}`;
        } catch (error: any) {
            console.error("S3 Upload Error:", error);
            throw new InternalServerErrorException('Error uploading to S3: ' + error.message);
        }
    }
}
