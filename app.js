const express = require('express');
const path = require('path');
const { engine } = require('express-handlebars');

require('./app_api/models/db');

const app = express();

// Set up Handlebars
app.engine('hbs', engine({
    extname: '.hbs',
    defaultLayout: 'main',
    layoutsDir: path.join(
        __dirname,
        'app_server',
        'views',
        'layouts'
    )
}));

app.set('view engine', 'hbs');

app.set('views', path.join(
    __dirname,
    'app_server',
    'views'
));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Static website files
app.use(express.static(
    path.join(__dirname, 'public')
));

// Import routes
const indexRouter = require('./app_server/routes/index');
const apiRouter = require('./app_api/routes/index');

// Connect routes
app.use('/api', (req, res, next) => {
    res.header('Access-Control-Allow-Origin', 'http://localhost:4200');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');

    if (req.method === 'OPTIONS') {
        return res.sendStatus(204);
    }

    next();
});
app.use('/api', apiRouter);
app.use('/', indexRouter);

// Start the website
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Travlr website running on port ${PORT}`);
});