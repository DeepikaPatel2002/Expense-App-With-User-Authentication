const User = require('./User');
const Expense = require('./Expense');

// Associations
User.hasMany(Expense, { foreignKey: 'userId', onDelete: 'CASCADE' });
Expense.belongsTo(User, { foreignKey: 'userId' });

module.exports = { User, Expense };
