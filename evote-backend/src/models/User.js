// // models/User.js
// const { DataTypes } = require('sequelize');

// module.exports = (sequelize) => {
//   const User = sequelize.define('User', {
//     id: {
//       type: DataTypes.INTEGER,
//       primaryKey: true,
//       autoIncrement: true,
//       allowNull: false
//     },
//     full_name: {
//       type: DataTypes.STRING(255),
//       allowNull: false,
//       validate: {
//         notEmpty: { msg: 'Full name is required' },
//         len: { args: [2, 255], msg: 'Full name must be 2-255 characters' }
//       }
//     },
//     email: {
//       type: DataTypes.STRING(255),
//       allowNull: false,
//       unique: true,
//       validate: {
//         isEmail: { msg: 'Please provide a valid email' },
//         notEmpty: { msg: 'Email is required' }
//       }
//     },
//     password: {
//       type: DataTypes.STRING(255),
//       allowNull: false
//     },
//     role_id: {
//       type: DataTypes.INTEGER,
//       allowNull: false,
//       references: {
//         model: 'roles',
//         key: 'id'
//       },
//       onUpdate: 'CASCADE',
//       onDelete: 'RESTRICT'
//     },
//     faculty_id: {
//       type: DataTypes.INTEGER,
//       allowNull: true,
//       references: {
//         model: 'faculties',
//         key: 'id'
//       },
//       onUpdate: 'CASCADE',
//       onDelete: 'SET NULL'
//     },
//     is_active: {
//       type: DataTypes.BOOLEAN,
//       allowNull: false,
//       defaultValue: true
//     },
//     photo_upload: {
//       type: DataTypes.STRING(255),
//       allowNull: true
//     }
//   }, {
//     tableName: 'users',
//     timestamps: false,        // ← Changed to false (this fixes the error)
//     underscored: true
//   });

//   return User;
// };


// models/User.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const User = sequelize.define('User', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    full_name: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true
    },
    password_hash: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    role_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    college_id: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    status: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: 'active'
    },
    // phone_number: {
    //   type: DataTypes.STRING(20),
    //   allowNull: true
    // }
  }, {
    tableName: 'users',
    timestamps: false,
    underscored: true
  });

  return User;
};