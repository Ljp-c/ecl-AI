const cloud = require('wx-server-sdk');

cloud.init();

exports.main = async (event, context) => {
  const { file, metadata } = event;
  const { userId, fileName, fileType } = metadata;

  try {
    // Upload file to Cloud Storage
    const uploadResult = await cloud.uploadFile({
      cloudPath: `uploads/${userId}/${Date.now()}_${fileName}`,
      fileContent: Buffer.from(file, 'base64'),
    });

    // Save file metadata to the database
    const db = cloud.database();
    const fileRecord = {
      fileId: uploadResult.fileID,
      fileName,
      fileType,
      fileUrl: uploadResult.fileID,
      uploadTime: new Date(),
      userId,
    };
    await db.collection('file_records').add({ data: fileRecord });

    return {
      code: 200,
      message: 'File uploaded successfully',
      data: {
        fileId: uploadResult.fileID,
        fileUrl: uploadResult.fileID,
      },
    };
  } catch (error) {
    console.error('File upload error:', error);
    return {
      code: 500,
      message: 'File upload failed',
      data: null,
    };
  }
};
