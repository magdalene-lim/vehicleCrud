const express = require('express');
const mysql = require('mysql2');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'SoiDft2026',
  database: 'vehicle_db'
});

connection.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err.message);
    process.exit(1);
  }

  console.log('Connected to MySQL database.');
});

app.get('/', (req, res) => {
  res.redirect('/vehicles');
});

app.get('/vehicles', (req, res) => {
  const sql = 'SELECT * FROM vehicles ORDER BY id DESC';

  connection.query(sql, (err, results) => {
    if (err) {
      console.error('Error loading vehicles:', err);
      return res.send('Error loading vehicles.');
    }

    res.render('index', { vehicles: results });
  });
});

app.get('/vehicles/add', (req, res) => {
  res.render('addVehicle');
});

app.post('/vehicles/add', (req, res) => {
  const { make, model, year, plate_number, color, daily_rate, status } = req.body;

  const sql = `INSERT INTO vehicles (make, model, year, plate_number, color, daily_rate, status)
               VALUES (?, ?, ?, ?, ?, ?, ?)`;

  connection.query(sql, [make, model, year, plate_number, color, daily_rate, status], (err) => {
    if (err) {
      console.error('Error adding vehicle:', err);
      return res.send('Failed to add vehicle.');
    }

    res.redirect('/vehicles');
  });
});

app.get('/vehicles/edit/:id', (req, res) => {
  const vehicleId = req.params.id;
  const sql = 'SELECT * FROM vehicles WHERE id = ?';

  connection.query(sql, [vehicleId], (err, results) => {
    if (err) {
      console.error('Error fetching vehicle:', err);
      return res.send('Vehicle not found.');
    }

    if (results.length === 0) {
      return res.send('Vehicle not found.');
    }

    res.render('editVehicle', { vehicle: results[0] });
  });
});

app.post('/vehicles/edit/:id', (req, res) => {
  const vehicleId = req.params.id;
  const { make, model, year, plate_number, color, daily_rate, status } = req.body;

  const sql = `UPDATE vehicles
               SET make = ?, model = ?, year = ?, plate_number = ?, color = ?, daily_rate = ?, status = ?
               WHERE id = ?`;

  connection.query(sql, [make, model, year, plate_number, color, daily_rate, status, vehicleId], (err) => {
    if (err) {
      console.error('Error updating vehicle:', err);
      return res.send('Failed to update vehicle.');
    }

    res.redirect('/vehicles');
  });
});

app.get('/vehicles/delete/:id', (req, res) => {
  const vehicleId = req.params.id;
  const sql = 'DELETE FROM vehicles WHERE id = ?';

  connection.query(sql, [vehicleId], (err) => {
    if (err) {
      console.error('Error deleting vehicle:', err);
      return res.send('Failed to delete vehicle.');
    }

    res.redirect('/vehicles');
  });
});

app.listen(PORT, () => {
  console.log(`Vehicle app running on http://localhost:${PORT}`);
});
