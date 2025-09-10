const pool = require("../config/db");

const Student = {
  create: async ({ user_id, course }) => {
    const [result] = await pool.execute(
      "INSERT INTO students (user_id, course, enrollment_date) VALUES (?, ?, CURDATE())",
      [user_id, course]
    );
    return result;
  },

  getAll: async () => {
    const [rows] = await pool.execute(
      "SELECT s.id, u.name, u.email, s.course, s.enrollment_date FROM students s JOIN users u ON s.user_id = u.id"
    );
    return rows;
  },

  getByUserId: async (user_id) => {
    const [rows] = await pool.execute(
      "SELECT s.id, u.name, u.email, s.course, s.enrollment_date FROM students s JOIN users u ON s.user_id = u.id WHERE u.id = ?",
      [user_id]
    );
    return rows[0];
  },

  update: async (id, course) => {
    const [result] = await pool.execute("UPDATE students SET course = ? WHERE id = ?", [course, id]);
    return result;
  },

  delete: async (id) => {
    const [result] = await pool.execute("DELETE FROM students WHERE id = ?", [id]);
    return result;
  },
};

module.exports = Student;
