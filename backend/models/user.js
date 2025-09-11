'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class User extends Model {
        static associate(models) {
        User.hasMany(models.Rating, { foreignKey: 'userId', as: 'ratings' });
        User.hasMany(models.Store, { foreignKey: 'ownerId', as: 'ownedStores' });
        }
    }
    User.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true
            },
            name: { type: DataTypes.STRING(60), allowNull: false },
            email: { type: DataTypes.STRING(255), allowNull: false, unique: true },
            passwordHash: { type: DataTypes.STRING(255), allowNull: false },
            address: { type: DataTypes.STRING(400), allowNull: true },
            role: { type: DataTypes.ENUM('admin', 'user', 'owner'), allowNull: false, defaultValue: 'user' }
        },
        {
            sequelize,
            modelName: 'User',
            tableName: 'Users',
            underscored: true,
            timestamps: true
        }
    );
    return User;
};
