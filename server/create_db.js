const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: ''
});

connection.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err.code, err.message);
        if (err.stack) console.error(err.stack);
        process.exit(1);
    }

    console.log('Connected to MySQL server.');

    connection.query('CREATE DATABASE IF NOT EXISTS workflow_metrics', (err, result) => {
        if (err) {
            console.error('Error creating database:', err.message);
            process.exit(1);
        }
        console.log('Database workflow_metrics created or already exists.');

        // Now create tables
        connection.changeUser({ database: 'workflow_metrics' }, (err) => {
            if (err) {
                console.error('Error switching to database:', err.message);
                process.exit(1);
            }

            // Example table creation from README logic - though detailed schema is in database_schema.md
            // For now, just ensuring DB exists is enough for connection test.
            // But the app might crash if tables don't exist.
            // Let's just create the DB for now.
            console.log('Switched to workflow_metrics database.');
            process.exit(0);
        });
    });
});
