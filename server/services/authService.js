
const jwt = require('jsonwebtoken');
const prisma = require('../../prisma/client.js');
const { JWT_SECRET, JWT_EXPIRATION_HOURS, ALLOWED_DOMAINS } = require('../config.js');

class AuthService {
  async login(identifier, password) {
    // Fast path for dev admin
    if (identifier === 'admin' && password === 'admin') {
       const mockAdmin = { id: 'admin', name: 'Administrador', isAdmin: true, isApproved: true };
       const token = this.generateToken(mockAdmin);
       return { token, user: mockAdmin };
    }

    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { id: identifier },
          { email: identifier }
        ]
      }
    });

    if (!user || user.password !== password) {
      throw new Error("Credenciales inválidas");
    }

    if (!user.isApproved) {
      throw new Error("Tu cuenta está pendiente de aprobación por el administrador.");
    }

    const token = this.generateToken(user);
    const { password: _, ...userWithoutPassword } = user;
    
    return { token, user: userWithoutPassword };
  }

  async register(data) {
    const { username, email, password, name, avatar } = data;

    const existing = await prisma.user.findFirst({
      where: { OR: [{ id: username }, { email: email }] }
    });

    if (existing) {
      throw new Error("El usuario o correo ya existe.");
    }

    const emailDomain = email.split('@')[1];
    const isApproved = ALLOWED_DOMAINS.includes(emailDomain);

    const newUser = await prisma.user.create({
      data: {
        id: username,
        email,
        password,
        name,
        avatar: avatar || `https://ui-avatars.com/api/?name=${name}`,
        totalPoints: 0,
        tieBreaker: 0,
        isAdmin: false,
        isApproved
      }
    });

    const { password: _, ...userWithoutPassword } = newUser;
    let token = null;

    if (isApproved) {
        token = this.generateToken(newUser);
    }

    return { 
        user: userWithoutPassword, 
        approved: isApproved, 
        token,
        message: isApproved ? null : "Cuenta creada. Esperando aprobación del administrador." 
    };
  }

  generateToken(user) {
      return jwt.sign(
        { id: user.id, name: user.name, isAdmin: user.isAdmin }, 
        JWT_SECRET, 
        { expiresIn: `${JWT_EXPIRATION_HOURS}h` }
      );
  }
}

module.exports = new AuthService();
