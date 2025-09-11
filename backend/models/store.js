'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Store extends Model {
        static associate(models) {
        Store.hasMany(models.Rating, { foreignKey: 'storeId', as: 'ratings' });
        Store.belongsTo(models.User, { foreignKey: 'ownerId', as: 'owner' });
        }
    }
    Store.init(
        {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        name: { type: DataTypes.STRING(200), allowNull: false },
        email: { type: DataTypes.STRING(255), allowNull: true },
        address: { type: DataTypes.STRING(400), allowNull: true },
        ownerId: { type: DataTypes.UUID, allowNull: true }
        },
        {
        sequelize,
        modelName: 'Store',
        tableName: 'Stores',
        underscored: true,
        timestamps: true
        }
    );
    return Store;
};
