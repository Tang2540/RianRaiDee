const crypto = require('crypto');
const multer = require('multer');
const multerS3 = require('multer-s3');
const { S3Client } = require('@aws-sdk/client-s3');

const s3 = new S3Client({ region: process.env.AWS_REGION });
const storage = multerS3({
  s3,
  bucket: (req, file, cb) => {
    if (!process.env.AWS_S3_BUCKET) return cb(new Error('AWS_S3_BUCKET is not configured'));
    cb(null, process.env.AWS_S3_BUCKET);
  },
  contentType: multerS3.AUTO_CONTENT_TYPE,
  key: (req, file, cb) => cb(null, `profiles/${crypto.randomUUID()}`)
});

const upload = multer({ storage });
module.exports = upload;
module.exports.s3 = s3;
