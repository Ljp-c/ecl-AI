const cloud = require('wx-server-sdk');

cloud.init();

exports.main = async (event, context) => {
  const { fileId } = event;

  try {
    const db = cloud.database();
    const result = await db.collection('file_records').where({ fileId }).get();

    if (result.data.length === 0) {
      return {
        code: 404,
        message: 'File not found',
        data: null,
      };
    }

    return {
      code: 200,
      message: 'File retrieved successfully',
      data: result.data[0],
    };
  } catch (error) {
    console.error('Error retrieving file:', error);
    return {
      code: 500,
      message: 'Failed to retrieve file',
      data: null,
    };
  }
};
