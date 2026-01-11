const express = require('express');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const taskContainerRoutes = require('./routes/container.routes');
const taskBookRoutes = require('./routes/task_book.routes');
const taskRecordRoutes = require('./routes/task_record.routes');

const app = express();

app.use(helmet());

app.use(cors({
    origin: 'http://localhost:4200',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.options('*', cors());

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/containers', taskContainerRoutes);
app.use('/api/taskbooks', taskBookRoutes);
app.use('/api/taskrecords', taskRecordRoutes);

module.exports = app;