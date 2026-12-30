const { connectDatabase } = require('./config/database');
const app = require('./app');

const PORT = process.env.PORT || 3000;
connectDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log('Listening on port ' + PORT);
    });
  })
  .catch((error) => {
    console.error('Error connecting to MySQL:', error);
    process.exitCode = 1;
  });
