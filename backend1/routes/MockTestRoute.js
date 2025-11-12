const express = require('express');
const router = express.Router();
const {
  getPublishedSeries,
  getTestsInSeries,
  getTestDetails,
  startTestAttempt,
  getAttemptData,
  saveResponse,
  submitTest,
  getTestHistory,
  // New comprehensive mock test system endpoints
  getCollectionsHierarchy,
  getStudentPYPTests,
  getStudentTopicWiseTests,
  getStudentSessionalTests,
  getStudentModuleTests,
  getTestDeclaration
} = require('../controllers/MockTestController');
const { authMiddleware, optionalAuth } = require('../middleware/authMiddleware');

// ================ SERIES-BASED TESTS ================
router.get('/series', getPublishedSeries);
router.get('/series/:seriesId/tests', optionalAuth, getTestsInSeries);

// ================ TEST DETAILS & ATTEMPTS ================
router.get('/test/:testId/details', optionalAuth, getTestDetails);
router.get('/test/:testId/declaration', getTestDeclaration);
router.post('/test/:testId/start', authMiddleware, startTestAttempt);
router.get('/attempt/:attemptId', authMiddleware, getAttemptData);
router.put('/attempt/:attemptId/response', authMiddleware, saveResponse);
router.post('/attempt/:attemptId/submit', authMiddleware, submitTest);
router.get('/history', authMiddleware, getTestHistory);

// ================ COMPREHENSIVE MOCK TEST SYSTEM ================
router.get('/collections/hierarchy', optionalAuth, getCollectionsHierarchy);
router.get('/tests/pyp', optionalAuth, getStudentPYPTests);
router.get('/tests/topic-wise', optionalAuth, getStudentTopicWiseTests);
router.get('/tests/sessional', optionalAuth, getStudentSessionalTests);
router.get('/tests/module', optionalAuth, getStudentModuleTests);

module.exports = router;
