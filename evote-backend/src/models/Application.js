// // models/Application.js
// const { DataTypes } = require('sequelize');

// module.exports = (sequelize) => {
//   const Application = sequelize.define('Application', {
//     id: {
//       type: DataTypes.INTEGER,
//       primaryKey: true,
//       autoIncrement: true,
//       allowNull: false
//     },
//     vacancy_id: {
//       type: DataTypes.INTEGER,
//       allowNull: false
//     },
//     full_name: {
//       type: DataTypes.STRING(255),
//       allowNull: false
//     },
//     email: {
//       type: DataTypes.STRING(255),
//       allowNull: false
//     },
//     gender: {
//       type: DataTypes.STRING(50),
//       allowNull: true
//     },
//     phone_number: {
//       type: DataTypes.STRING(20),
//       allowNull: true
//     },
//     disability: {
//       type: DataTypes.TEXT,
//       allowNull: true
//     },
//     photo_upload: {
//       type: DataTypes.STRING(500),
//       allowNull: true
//     },
//     status: {
//       type: DataTypes.STRING(50),
//       defaultValue: 'pending'
//     },
//     applied_at: {
//       type: DataTypes.DATE,
//       defaultValue: DataTypes.NOW
//     }
//   }, {
//     tableName: 'applications',
//     timestamps: false,
//     underscored: true
//   });

//   return Application;
// };
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Application = sequelize.define('Application', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

    vacancy_id: { type: DataTypes.INTEGER, allowNull: false },

    full_name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },

    gender: DataTypes.STRING,
    phone_number: DataTypes.STRING,
    disability: DataTypes.TEXT,

    // ✅ BASE64 IMAGE
    photo_upload: DataTypes.TEXT,

    // ✅ TEXT + FILE
  
    strategic_plan_file: DataTypes.TEXT,
    

    // ✅ PDF
    educational_document: DataTypes.TEXT,

    status: {
      type: DataTypes.STRING,
      defaultValue: 'pending'
    },

    applied_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }

  }, {
    tableName: 'applications',
    timestamps: false,
    underscored: true
  });

  return Application;
};