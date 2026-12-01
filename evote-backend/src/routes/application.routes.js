// // routes/application.routes.js
// const express = require("express");
// const router = express.Router();

// const models = require("../models");
// const applicationController = require("../controllers/application.controller")(models);

// const protect = require("../middleware/authMiddleware");
// const authorizeRoles = require("../middleware/roleMiddleware");

// // ======================
// // FIX: MULTER MUST EXIST
// // ======================
// const multer = require("multer");
// const path = require("path");

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },
//   filename: (req, file, cb) => {
//     const unique =
//       Date.now() + "-" + Math.round(Math.random() * 1e9);

//     cb(null, unique + path.extname(file.originalname));
//   }
// });

// const upload = multer({ storage });

// // ======================
// // PUBLIC APPLY ROUTE (FIXED)
// // ======================
// router.post(
//   "/",
//   upload.fields([
//     { name: "photo_upload", maxCount: 1 },
//     { name: "documents[]", maxCount: 10 }
//   ]),
//   applicationController.createApplication
// );

// // ======================
// // ADMIN ROUTES
// // ======================
// router.get(
//   "/",
//   protect,
//   authorizeRoles("system administrator", "election_manager"),
//   applicationController.getApplications
// );

// router.get(
//   "/:id",
//   protect,
//   authorizeRoles("system administrator", "election_manager"),
//   applicationController.getApplicationById
// );

// // ======================
// // STATUS UPDATE
// // ======================
// router.put(
//   "/:id/status",
//   protect,
//   authorizeRoles("system administrator", "election_manager"),
//   applicationController.updateApplicationStatus
// );

// module.exports = router;
// routes/application.routes.js
// const express = require("express");
// const router = express.Router();

// const models = require("../models");
// const applicationController = require("../controllers/application.controller")(models);

// const protect = require("../middleware/authMiddleware");
// const authorizeRoles = require("../middleware/roleMiddleware");

// const multer = require("multer");
// const path = require("path");

// // ======================
// // STORAGE CONFIG
// // ======================
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },
//   filename: (req, file, cb) => {
//     const unique =
//       Date.now() + "-" + Math.round(Math.random() * 1e9);

//     cb(null, unique + path.extname(file.originalname));
//   }
// });

// const upload = multer({ storage });

// // ======================
// // ✅ FIXED APPLY ROUTE
// // ======================
// router.post(
//   "/",
//   upload.fields([
//     { name: "photo_upload", maxCount: 1 },
//     { name: "strategic_plan_file", maxCount: 1 },
//     { name: "educational_document", maxCount: 1 },
//     { name: "work_efficiency_file", maxCount: 1 }
//   ]),
//   applicationController.createApplication
// );

// // ======================
// // ADMIN ROUTES
// // ======================
// router.get(
//   "/",
//   protect,
//   authorizeRoles("system administrator", "election_manager"),
//   applicationController.getApplications
// );

// router.get(
//   "/:id",
//   protect,
//   authorizeRoles("system administrator", "election_manager"),
//   applicationController.getApplicationById
// );

// // ======================
// // STATUS UPDATE
// // ======================
// router.put(
//   "/:id/status",
//   protect,
//   authorizeRoles("system administrator", "election_manager"),
//   applicationController.updateApplicationStatus
// );

// module.exports = router;
// routes/application.routes.js
const express = require("express");
const router = express.Router();

const models = require("../models");

// ✅ VERY IMPORTANT: make sure controller is a function
const applicationControllerFactory = require("../controllers/application.controller");

// ✅ PASS models properly
const applicationController = applicationControllerFactory(models);

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// ======================
// APPLY ROUTE
// ======================
router.post(
  "/",
  applicationController.createApplication
);

// ======================
// ADMIN ROUTES
// ======================
router.get(
  "/",
  protect,
  authorizeRoles("system administrator", "election_manager"),
  applicationController.getApplications
);

router.get(
  "/:id",
  protect,
  authorizeRoles("system administrator", "election_manager"),
  applicationController.getApplicationById
);

router.put(
  "/:id/status",
  protect,
  authorizeRoles("system administrator", "election_manager"),
  applicationController.updateApplicationStatus
);

module.exports = router;