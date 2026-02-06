
const userService = require('../services/userService.js');

class UserController {
  async getAll(req, res) {
    try {
      const users = await userService.getAllUsers();
      res.json(users);
    } catch (e) {
      res.status(500).json({ error: "Error fetching users" });
    }
  }

  async getMe(req, res) {
    try {
      const user = await userService.getUserById(req.user.id);
      if (!user) return res.status(404).json({ error: "User not found" });
      res.json(user);
    } catch (e) {
      res.status(500).json({ error: "Error fetching user profile" });
    }
  }

  async approve(req, res) {
    try {
      const user = await userService.approveUser(req.params.id);
      res.json(user);
    } catch (e) {
      res.status(500).json({ error: "Error approving user" });
    }
  }
}

module.exports = new UserController();
