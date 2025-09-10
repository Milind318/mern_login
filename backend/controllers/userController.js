// controllers/userController.js
const userModel = require('../models/userModel');

const userController = {
  getAllUsers: async (req, res) => {
    try {
      const { page, limit } = req.query;
      if (page && limit) {
        const p = Number(page);
        const l = Number(limit);
        const offset = (p - 1) * l;
        const users = await userModel.getAllUsers({ limit: l, offset });
        return res.json({ users });
      }
      const users = await userModel.getAllUsers({});
      return res.json({ users });
    } catch (err) {
      return res.status(500).json({ message: 'Server error', error: err.message });
    }
  }
};

module.exports = userController;
