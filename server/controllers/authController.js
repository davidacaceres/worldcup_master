
const authService = require('../services/authService.js');

class AuthController {
  async login(req, res) {
    try {
      const { identifier, password } = req.body;
      const result = await authService.login(identifier, password);
      res.json(result);
    } catch (e) {
      const status = e.message.includes('aprobación') ? 403 : 401;
      res.status(status).json({ error: e.message });
    }
  }

  async register(req, res) {
    try {
      const result = await authService.register(req.body);
      res.json(result);
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  }
}

module.exports = new AuthController();
