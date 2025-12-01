require('dotenv').config();
const app = require('./src/app');                // FIXED PATH
const { sequelize } = require('./src/models');   // FIXED PATH
const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected');

    // SAFE sync (alter: true only for development)
    await sequelize.sync();

    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  } catch (err) {
    console.error('Unable to start server:', err);
    process.exit(1);
  }
})();
