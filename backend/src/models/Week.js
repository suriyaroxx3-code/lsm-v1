import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import Course from './Course.js';

const Week = sequelize.define('Week', {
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
  weekNumber: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  topic: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('Draft', 'Needs Review', 'Final', 'Published'),
    defaultValue: 'Draft',
  },
  remarks: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
}, {
  tableName: 'weeks',
  timestamps: true,
});

Course.hasMany(Week, { foreignKey: 'courseId', as: 'weeks' });
Week.belongsTo(Course, { foreignKey: 'courseId', as: 'course' });

export default Week;
