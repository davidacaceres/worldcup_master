
const express = require('express');
const { authenticateToken, isAdmin } = require('../middlewares/authMiddleware.js');
const authController = require('../controllers/authController.js');
const userController = require('../controllers/userController.js');
const matchController = require('../controllers/matchController.js');
const dataController = require('../controllers/dataController.js');

const router = express.Router();

// --- PUBLIC ROUTES ---
router.post('/login', (req, res) => authController.login(req, res));
router.post('/register', (req, res) => authController.register(req, res));

router.get('/phases', (req, res) => dataController.getPhases(req, res));
router.get('/groups', (req, res) => dataController.getGroups(req, res));
router.get('/prizes', (req, res) => dataController.getPrizes(req, res));
router.get('/matches', (req, res) => matchController.getAll(req, res));
router.get('/users', (req, res) => userController.getAll(req, res));
router.get('/predictions', (req, res) => dataController.getAllPredictions(req, res));

// --- AUTHENTICATED USER ROUTES ---
router.get('/users/me', authenticateToken, (req, res) => userController.getMe(req, res));
router.get('/predictions/me', authenticateToken, (req, res) => dataController.getMyPredictions(req, res));
router.post('/predictions', authenticateToken, (req, res) => dataController.createPrediction(req, res));

// --- ADMIN ROUTES (Protected by ADMIN Role) ---
const adminRouter = express.Router();

adminRouter.use(authenticateToken);
adminRouter.use(isAdmin);

adminRouter.post('/users/:id/approve', (req, res) => userController.approve(req, res));
adminRouter.post('/matches', (req, res) => matchController.create(req, res));
adminRouter.delete('/matches/:id', (req, res) => matchController.delete(req, res));
adminRouter.post('/matches/:id/result', (req, res) => matchController.updateResult(req, res));
adminRouter.post('/phases', (req, res) => dataController.createPhase(req, res));
adminRouter.post('/groups', (req, res) => dataController.createGroup(req, res));

router.use('/admin', adminRouter);

module.exports = router;
