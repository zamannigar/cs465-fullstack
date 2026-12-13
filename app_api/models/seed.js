const mongoose = require('./db');
const Trip = require('./travlr');
const fs = require('fs');
const path = require('path');

const tripsPath = path.join(
    __dirname,
    '../../data/trips.json'
);

const trips = JSON.parse(
    fs.readFileSync(tripsPath, 'utf8')
);

const seedDB = async () => {
    try {
        await mongoose.connection.asPromise();

        await Trip.deleteMany({});
        await Trip.insertMany(trips);

        console.log('Trips successfully added to MongoDB.');
    } catch (err) {
        console.error('Database seeding failed:', err);
        process.exitCode = 1;
    } finally {
        await mongoose.connection.close();
    }
};

seedDB();