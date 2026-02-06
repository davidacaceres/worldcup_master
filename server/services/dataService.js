
const prisma = require('../../prisma/client.js');

class DataService {
  async getPhases() {
    return await prisma.phase.findMany({ orderBy: { order: 'asc' } });
  }

  async createPhase(name, order) {
    return await prisma.phase.create({
      data: { id: `p${Date.now()}`, name, order: parseInt(order) }
    });
  }

  async getGroups() {
    return await prisma.group.findMany({ orderBy: { order: 'asc' } });
  }

  async createGroup(name, order, phaseId) {
    return await prisma.group.create({
      data: { id: `g${Date.now()}`, name, order: parseInt(order), phaseId }
    });
  }

  async getPrizes() {
    return await prisma.prize.findMany({ orderBy: { rank: 'asc' } });
  }

  async getUserPredictions(userId) {
    return await prisma.prediction.findMany({ where: { userId } });
  }

  async getAllPredictions() {
    return await prisma.prediction.findMany({ 
        select: { userId: true, points: true, matchId: true, homeScore: true, awayScore: true } 
    });
  }

  async createPrediction(data) {
     const { userId, matchId, homeScore, awayScore } = data;
     
     const existing = await prisma.prediction.findFirst({
         where: { userId, matchId }
     });

     if (existing) {
         return await prisma.prediction.update({
             where: { id: existing.id },
             data: { homeScore, awayScore, timestamp: Date.now() }
         });
     } else {
         return await prisma.prediction.create({
             data: {
                 id: `pred${Date.now()}`,
                 userId, matchId, homeScore, awayScore,
                 timestamp: Date.now(),
                 points: 0
             }
         });
     }
  }
}

module.exports = new DataService();
