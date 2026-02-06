
const prisma = require('../../prisma/client.js');

class UserService {
  async getAllUsers() {
    return await prisma.user.findMany({ 
      select: { id: true, name: true, email: true, avatar: true, totalPoints: true, tieBreaker: true, isApproved: true, isAdmin: true },
      orderBy: [{ totalPoints: 'desc' }, { tieBreaker: 'asc' }] 
    });
  }

  async getUserById(id) {
    const user = await prisma.user.findUnique({ where: { id }});
    if (!user) return null;
    const { password: _, ...cleanUser } = user;
    return cleanUser;
  }

  async approveUser(id) {
    return await prisma.user.update({
        where: { id },
        data: { isApproved: true }
    });
  }
}

module.exports = new UserService();
