'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Comments extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Comments.belongsTo(models.Post,{foreignKey:'postId'})
      Comments.belongsTo(models.User,{foreignKey:'userId'})

    }
  }
  Comments.init({
    content: DataTypes.TEXT,
    
      postId:{ 
      type:DataTypes.INTEGER,
      references: {
    model: 'Posts',
    key: 'id',
  },},

    userId: {
      type:DataTypes.INTEGER,
    references: {
      model: 'Users',
      key: 'id',
  }},
  }, {
    sequelize,
    modelName: 'Comments',
  });
  return Comments;
};