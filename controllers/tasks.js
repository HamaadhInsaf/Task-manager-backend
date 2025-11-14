import db from "../db.js";

export const getAllTasks = (req, res) => {
  const sql = "SELECT * FROM tasks";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching tasks:", err);
      res.status(500).json({ error: "Database error" });
    } else {
      res.json(results);
    }
  });
};

export const getTaskById = (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM tasks WHERE id = ?";
  db.query(sql, [id], (err, results) => {
    if (err) {
      res.status(500).json({ error: "Database error" });
    } else if (results.length === 0) {
      res.status(404).json({ message: "Task not found" });
    } else {
      res.json(results[0]);
    }
  });
};

export const createTask = (req, res) => {
  const { task_name, due_date, user_id } = req.body;

  if (!task_name || !due_date || !user_id) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const status = "Pending"; // default status
  const sql =
    "INSERT INTO tasks (task_name, due_date, user_id, status) VALUES (?, ?, ?, ?)";

  db.query(sql, [task_name, due_date, user_id, status], (err, result) => {
    if (err) {
      console.error("Error inserting task:", err);
      res.status(500).json({ error: "Database error" });
    } else {
      res
        .status(201)
        .json({ message: "Task created successfully", taskId: result.insertId });
    }
  });
};

export const updateTask = (req, res) => {
  const { id } = req.params;
  const { task_name, due_date, user_id, status } = req.body;

  // Validate status value
  const allowedStatuses = ["Pending", "In Progress", "Completed"];
  if (status && !allowedStatuses.includes(status)) {
    return res.status(400).json({
      error: "Invalid status value. Must be one of: Pending, In Progress, Completed",
    });
  }

  const sql =
    "UPDATE tasks SET task_name = ?, due_date = ?, user_id = ?, status = ? WHERE id = ?";
  db.query(sql, [task_name, due_date, user_id, status, id], (err, result) => {
    if (err) {
      console.error("Error updating task:", err);
      res.status(500).json({ error: "Database error" });
    } else if (result.affectedRows === 0) {
      res.status(404).json({ message: "Task not found" });
    } else {
      res.json({ message: "Task updated successfully" });
    }
  });
};

export const deleteTask = (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM tasks WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting task:", err);
      res.status(500).json({ error: "Database error" });
    } else if (result.affectedRows === 0) {
      res.status(404).json({ message: "Task not found" });
    } else {
      res.json({ message: "Task deleted successfully" });
    }
  });
};