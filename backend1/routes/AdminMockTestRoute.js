const express = require('express');
const router = express.Router();
const {
  createSeries,
  getAllSeries,
  createTest,
  createQuestion,
  getQuestions,
  toggleSeriesPublication,
  toggleTestPublication,
  getTestAnalytics,
  // Collection management
  createCollection,
  getAllCollections,
  updateCollection,
  deleteCollection,
  // Type-aware test creation
  createPYPTest,
  createSessionalTest,
  createModuleTest,
  // Specialized fetching
  getPYPTests,
  getTopicWiseTests,
  getSessionalTests,
  getModuleTests
} = require('../controllers/AdminMockTestController');
const { adminAuth } = require('../middleware/authMiddleware');

// ================ SERIES MANAGEMENT ================
router.post('/series', adminAuth, createSeries);
router.get('/series', adminAuth, getAllSeries);
router.put('/series/:seriesId/publish', adminAuth, toggleSeriesPublication);

// ================ TEST MANAGEMENT ================
router.post('/test', adminAuth, createTest);
router.put('/test/:testId/publish', adminAuth, toggleTestPublication);
router.get('/test/:testId/analytics', adminAuth, getTestAnalytics);

// ================ QUESTION MANAGEMENT ================
router.post('/question', adminAuth, createQuestion);
router.get('/questions', adminAuth, getQuestions);

// ================ COLLECTION MANAGEMENT ================
router.post('/collections', adminAuth, createCollection);
router.get('/collections', adminAuth, getAllCollections);
router.put('/collections/:collectionId', adminAuth, updateCollection);
router.delete('/collections/:collectionId', adminAuth, deleteCollection);

// ================ TYPE-AWARE TEST CREATION ================
router.post('/test/pyp', adminAuth, createPYPTest);
router.post('/test/sessional', adminAuth, createSessionalTest);
router.post('/test/module', adminAuth, createModuleTest);

// ================ SPECIALIZED FETCHING ================
router.get('/tests/pyp', adminAuth, getPYPTests);
router.get('/tests/topic-wise', adminAuth, getTopicWiseTests);
router.get('/tests/sessional', adminAuth, getSessionalTests);
router.get('/tests/module', adminAuth, getModuleTests);

module.exports = router;
