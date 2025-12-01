const express = require('express');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');
const organizationRoutes = require('./routes/organization');
const locationRoutes = require('./routes/location');
const departmentRoutes = require('./routes/department');
const emergencyContactRoutes = require('./routes/emergencyContacts');
const responderGroupRoutes = require("./routes/responderGroups");
const colorCodeRoutes = require('./routes/colorCode');


const app = express();

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use('/api/auth', authRoutes);
app.use('/api/organizations', organizationRoutes);
app.use('/api/locations', locationRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/emergency-contacts', emergencyContactRoutes);
app.use("/api/responder-groups", responderGroupRoutes);
app.use('/api/color-codes', colorCodeRoutes);




// Routes
app.use('/api/auth', authRoutes);

// Health check route
app.get('/', (req, res) => res.json({ ok: true, msg: 'Omni Alert API' }));

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

module.exports = app;
