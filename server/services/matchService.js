
const prisma = require('../../prisma/client.js');

class MatchService {
  async getAllMatches(phaseId) {
    const where = phaseId && phaseId !== 'all' ? { phaseId } : {};
    return await prisma.match.findMany({
      where,
      include: { homeTeam: true, awayTeam: true },
      orderBy: { date: 'asc' }
    });
  }

  async createMatch(data) {
    const { homeTeamId, awayTeamId, date, phaseId, groupId, homePlaceholder, awayPlaceholder, stadium } = data;
    return await prisma.match.create({
      data: {
        id: `m${Date.now()}`,
        homeTeamId: homeTeamId || null,
        awayTeamId: awayTeamId || null,
        homePlaceholder: homePlaceholder || null,
        awayPlaceholder: awayPlaceholder || null,
        date: new Date(date),
        stadium: stadium || null,
        phaseId,
        groupId: groupId || null,
        status: 'pending'
      },
      include: { homeTeam: true, awayTeam: true }
    });
  }

  async deleteMatch(id) {
    await prisma.prediction.deleteMany({ where: { matchId: id } });
    return await prisma.match.delete({ where: { id } });
  }

  async updateResult(id, homeScore, awayScore, isFinal) {
    const actualHome = parseInt(homeScore);
    const actualAway = parseInt(awayScore);
    const newStatus = isFinal ? 'finished' : 'pending';

    const updatedMatch = await prisma.match.update({
      where: { id },
      data: { 
          actualHomeScore: actualHome, 
          actualAwayScore: actualAway, 
          status: newStatus 
      },
      include: { homeTeam: true, awayTeam: true } 
    });

    let winners = [];

    // Calculate points if final
    if (isFinal) {
        const predictions = await prisma.prediction.findMany({ 
            where: { matchId: id },
            include: { user: true }
        });

        for (const pred of predictions) {
          let points = 0;
          const pH = pred.homeScore;
          const pA = pred.awayScore;
          const isExact = pH === actualHome && pA === actualAway;
          
          if (isExact) points = 5;
          else {
            const actualSign = Math.sign(actualHome - actualAway);
            const predSign = Math.sign(pH - pA);
            if (actualSign === predSign) points = 3;
            else if (pH === actualHome || pA === actualAway) points = 1;
          }

          if (points > 0) {
            await prisma.user.update({
              where: { id: pred.userId },
              data: { totalPoints: { increment: points } }
            });
            winners.push({
                userId: pred.user.id,
                name: pred.user.name,
                avatar: pred.user.avatar,
                points: points
            });
          }
          await prisma.prediction.update({
            where: { id: pred.id },
            data: { points: points }
          });
        }
    }

    return { 
        match: updatedMatch, 
        winners, 
        isFinal,
        homeScore: actualHome,
        awayScore: actualAway
    };
  }
}

module.exports = new MatchService();
