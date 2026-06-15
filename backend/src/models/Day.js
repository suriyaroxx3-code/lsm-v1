import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import Week from './Week.js';

const Day = sequelize.define('Day', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  weekId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: Week, key: 'id' },
  },
  dayNumber: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  topic: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM('Draft', 'Needs Review', 'Final'),
    defaultValue: 'Draft',
  },
  tags: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: [],
  },
  videoFile:   { type: DataTypes.STRING, allowNull: true },
  videoLink:   { type: DataTypes.STRING, allowNull: true },
  notesFile:   { type: DataTypes.STRING, allowNull: true },
  notesLink:   { type: DataTypes.STRING, allowNull: true },
  pptFile:     { type: DataTypes.STRING, allowNull: true },
  pptLink:     { type: DataTypes.STRING, allowNull: true },
  lastUpdated: { type: DataTypes.DATE,   allowNull: true },
  revisionNote:{ type: DataTypes.STRING, allowNull: true },
  assessment: {
    type: DataTypes.JSONB,
    defaultValue: { title: '', link: '' },
  },
  assignment: {
    type: DataTypes.JSONB,
    defaultValue: { title: '', instructions: '', submissionLink: '', dueDate: '' },
  },
}, {
  tableName: 'days',
  timestamps: true,
});

Week.hasMany(Day, { foreignKey: 'weekId', as: 'days' });
Day.belongsTo(Week, { foreignKey: 'weekId', as: 'week' });

export default Day;
