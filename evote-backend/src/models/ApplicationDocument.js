// // models/ApplicationDocument.js
// const { DataTypes } = require('sequelize');

// module.exports = (sequelize) => {
//   const ApplicationDocument = sequelize.define('ApplicationDocument', {
//     id: {
//       type: DataTypes.INTEGER,
//       primaryKey: true,
//       autoIncrement: true,
//       allowNull: false
//     },
//     application_id: {
//       type: DataTypes.INTEGER,
//       allowNull: false
//     },
//     educational_level: {
//       type: DataTypes.TEXT,
//       allowNull: true
//     },
//     work_experience: {
//       type: DataTypes.TEXT,
//       allowNull: true
//     },
//     leadership: {
//       type: DataTypes.TEXT,
//       allowNull: true
//     },
//     work_efficiency: {
//       type: DataTypes.TEXT,
//       allowNull: true
//     },
//     uploaded_file: {
//       type: DataTypes.STRING(500),
//       allowNull: true
//     },
//     gender: {
//       type: DataTypes.STRING(50),
//       allowNull: true
//     },
//     disability: {
//       type: DataTypes.TEXT,
//       allowNull: true
//     },
//     uploaded_at: {
//       type: DataTypes.DATE,
//       defaultValue: DataTypes.NOW
//     }
//   }, {
//     tableName: 'application_documents',
//     timestamps: false,
//     underscored: true
//   });

//   return ApplicationDocument;
// };
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ApplicationDocument = sequelize.define('ApplicationDocument', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

    application_id: { type: DataTypes.INTEGER, allowNull: false },

    // ✅ ALL FILES BASE64
    educational_level: DataTypes.TEXT,
    work_experience: DataTypes.TEXT,
    leadership: DataTypes.TEXT,
    work_efficiency: DataTypes.TEXT,

    

  }, {
    tableName: 'application_documents',
    timestamps: false,
    underscored: true
  });

  return ApplicationDocument;
};