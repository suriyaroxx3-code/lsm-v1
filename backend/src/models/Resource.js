import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import Course from './Course.js';

const Resource = sequelize.define('Resource', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  courseId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: Course, key: 'id' },
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  type: {
    type: DataTypes.ENUM('Document', 'Link', 'Tool', 'Reading'),
    defaultValue: 'Document',
  },
  link: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  tableName: 'resources',
  timestamps: true,
});

Course.hasMany(Resource, { foreignKey: 'courseId', as: 'resources' });
Resource.belongsTo(Course, { foreignKey: 'courseId', as: 'course' });

export default Resource;
