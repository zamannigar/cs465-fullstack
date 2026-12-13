const tripsEndpoint =
    `http://localhost:${process.env.PORT || 3000}/api/trips`;

const options = {
    method: 'GET',
    headers: {
        'Accept': 'application/json'
    }
};

const travel = async (req, res) => {
    try {
        const response = await fetch(
            tripsEndpoint,
            options
        );

        if (!response.ok) {
            throw new Error(
                `API returned status ${response.status}`
            );
        }

        const trips = await response.json();

        res.render('travel', {
            title: 'Travlr Getaways',
            trips: trips
        });
    } catch (err) {
        console.error('Error retrieving trips:', err);

        res.status(500).send(
            'Unable to retrieve trips from the API.'
        );
    }
};

module.exports = {
    travel
};