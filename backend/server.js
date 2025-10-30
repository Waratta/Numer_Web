const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "numer"
});

db.connect(err => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("Connected to MySQL Database!");
});

app.get('/', (req, res) => {
  return res.json("From Backend Side");
});

// Simpson’s Composite Rule
app.post('/api/comsin', (req, res) => {
  const { fx, n, a, b, result } = req.body;
  console.log("Received POST:", { fx, n, a, b, result });

  const sql = "INSERT INTO comsin(fx, n, a, b, result) VALUES (?,?,?,?,?)";
  db.query(sql, [fx, n, a, b, result], (err, resultQuery) => {
    if (err) {
      console.error("DB Insert error:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Problem saved successfully!", id: resultQuery.insertId });
  });
});

app.get('/api/comsin', (req, res) => {
  const sql = "SELECT * FROM comsin";
  db.query(sql, (err, data) => {
    if (err) {
      console.error("DB Query error:", err);
      return res.status(500).json({ error: err.message });
    }
    return res.json(data);
  });
});

// Trapezoidal Composite Rule
app.post('/api/comtra', (req, res) => {
  const { fx, n, a, b, result } = req.body;
  console.log("Received POST:", { fx, n, a, b, result });

  const sql = "INSERT INTO comtra(fx, n, a, b, result) VALUES (?,?,?,?,?)";
  db.query(sql, [fx, n, a, b, result], (err, resultQuery) => {
    if (err) {
      console.error("DB Insert error:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Problem saved successfully!", id: resultQuery.insertId });
  });
});

app.get('/api/comtra', (req, res) => {
  const sql = "SELECT * FROM comtra";
  db.query(sql, (err, data) => {
    if (err) {
      console.error("DB Query error:", err);
      return res.status(500).json({ error: err.message });
    }
    return res.json(data);
  });
});

//Simpson Rule
app.post('/api/sin', (req, res) => {
  const {fx, a, b, result} = req.body;
  console.log("Received POST:" , {fx, a, b, result});

  const sql = "INSERT INTO sin(fx, a, b, result) VALUES(?,?,?,?)";
  db.query(sql, [fx, a, b, result], (err, resultQuery) => {
    if(err) {
      console.error("DB Insert error:" ,err);
      return res.status(500).json({ error: err.message});
    }
    res.json({message: "Problem saved successfully", id: resultQuery.insertId});
  });
});

app.get('/api/sin', (req,res) => {
  const sql = "SELECT * FROM sin";
  db.query(sql, (err, data) => {
    if(err){
      console.error("DB Query error:" ,err);
      return res.status(500).json({error: err.message});
    }
    return res.json(data);
  });
});

//Trapezoidal Rule
app.post('/api/tra', (req, res) => {
  const { fx, a, b, result } = req.body;
  console.log("Received POST:", { fx, a, b, result });

  const sql = "INSERT INTO tra(fx, a, b, result) VALUES (?,?,?,?)";
  db.query(sql, [fx, a, b, result], (err, resultQuery) => {
    if (err) {
      console.error("DB Insert error:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Problem saved successfully!", id: resultQuery.insertId });
  });
});

app.get('/api/tra', (req, res) => {
  const sql = "SELECT * FROM tra";
  db.query(sql, (err, data) => {
    if (err) {
      console.error("DB Query error:", err);
      return res.status(500).json({ error: err.message });
    }
    return res.json(data);
  });
});

app.listen(8081, () => {
  console.log("Server listening on port 8081");
});
