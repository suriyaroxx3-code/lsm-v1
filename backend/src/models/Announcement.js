import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import Course from './Course.js';

const Announcement = sequelize.define('Announcement', {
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
  msg: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  postedBy: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  tableName: 'announcements',
  timestamps: true,
});

Course.hasMany(Announcement, { foreignKey: 'courseId', as: 'announcements' });
Announcement.belongsTo(Course, { foreignKey: 'courseId', as: 'course' });

export default Announcement;
