
const matchService = require('../services/matchService.js');

class MatchController {
  async getAll(req, res) {
    try {
      const matches = await matchService.getAllMatches(req.query.phaseId);
      res.json(matches);
    } catch (e) {
      res.status(500).json({ error: "Error fetching matches" });
    }
  }

  async create(req, res) {
    try {
      const match = await matchService.createMatch(req.body);
      res.json(match);
    } catch (e) {
      res.status(500).json({ error: "Error creating match" });
    }
  }

  async delete(req, res) {
    try {
      await matchService.deleteMatch(req.params.id);
      res.json({ success: true });
    } catch (e) {
      res.status(500).json({ error: "Error deleting match" });
    }
  }

  async updateResult(req, res) {
    try {
      const { id } = req.params;
      const { homeScore, awayScore, isFinal } = req.body;
      
      const result = await matchService.updateResult(id, homeScore, awayScore, isFinal);

      // Socket Emission (using req.io attached in server/index.js)
      req.io.emit('match_finished', {
          matchId: id,
          homeTeam: result.match.homeTeam,
          awayTeam: result.match.awayTeam,
          homePlaceholder: result.match.homePlaceholder,
          awayPlaceholder: result.match.awayPlaceholder,
          homeScore: result.homeScore,
          awayScore: result.awayScore,
          winners: result.winners,
          isFinal: result.isFinal
      });

      res.json({ success: true, match: result.match });
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: "Failed to process match results" });
    }
  }
}

module.exports = new MatchController();
