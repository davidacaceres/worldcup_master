
const dataService = require('../services/dataService.js');

class DataController {
  // --- Phases ---
  async getPhases(req, res) {
    const data = await dataService.getPhases();
    res.json(data);
  }
  async createPhase(req, res) {
    try {
        const { name, order } = req.body;
        const data = await dataService.createPhase(name, order);
        res.json(data);
    } catch(e) { res.status(500).json({error: "Error creating phase"}); }
  }

  // --- Groups ---
  async getGroups(req, res) {
    try {
        const data = await dataService.getGroups();
        res.json(data);
    } catch(e) { res.json([]); }
  }
  async createGroup(req, res) {
    try {
        const { name, order, phaseId } = req.body;
        const data = await dataService.createGroup(name, order, phaseId);
        res.json(data);
    } catch(e) { res.status(500).json({error: "Error creating group"}); }
  }

  // --- Prizes ---
  async getPrizes(req, res) {
    const data = await dataService.getPrizes();
    res.json(data);
  }

  // --- Predictions ---
  async getMyPredictions(req, res) {
    const data = await dataService.getUserPredictions(req.user.id);
    res.json(data);
  }

  async getAllPredictions(req, res) {
    try {
        const data = await dataService.getAllPredictions();
        res.json(data);
    } catch(e) { res.status(500).json({error: "Error fetching predictions"}); }
  }
  
  async createPrediction(req, res) {
      try {
          const { matchId, homeScore, awayScore } = req.body;
          // User ID comes from token
          const data = await dataService.createPrediction({
              userId: req.user.id,
              matchId, homeScore, awayScore
          });
          res.json(data);
      } catch(e) { res.status(500).json({error: "Error saving prediction"}); }
  }
}

module.exports = new DataController();
