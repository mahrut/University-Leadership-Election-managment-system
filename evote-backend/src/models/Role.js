// // models/Role.js
// const { DataTypes } = require('sequelize');

// module.exports = (sequelize) => {
//   const Role = sequelize.define('Role', {
//     id: {
//       type: DataTypes.INTEGER,
//       primaryKey: true,
//       autoIncrement: true,
//       allowNull: false
//     },
//     name: {
//       type: DataTypes.STRING(100),
//       allowNull: false,
//       unique: true,
//       validate: {
//         notEmpty: { msg: 'Role name is required' },
//         len: { args: [2, 100], msg: 'Role name must be between 2 and 100 characters' }
//       }
//     }
//   }, {
//     tableName: 'roles',
//     timestamps: false,
//     underscored: true
//   });

//   return Role;
// };

// models/Role.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Role = sequelize.define('Role', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    role_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true
    }
  }, {
    tableName: 'roles',
    timestamps: false,
    underscored: true
  });

  return Role;
};