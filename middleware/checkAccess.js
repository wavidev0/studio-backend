module.exports = () => (req, res, next) => {
  const token = req.headers.key || req.body.key || req.query.key;

  

  // if (token) {
    // if (token === process?.env?.secretKey) {
      // console.log('Authorization successful');
      next();
    // } else {
  //     console.log('Unauthorized access attempt with token:', token);
  //     return res.status(400).json({ status: false, error: 'Unauthorized Access' });
  //   }
  // } else {
  //   console.log('No token provided');
  //   return res.status(400).json({ status: false, error: 'Unauthorized Access' });
  // }
};
