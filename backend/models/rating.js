'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Rating extends Model {
        static associate(models) {
        Rating.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
        Rating.belongsTo(models.Store, { foreignKey: 'storeId', as: 'store' });
        }
    }
    Rating.init(
        {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        userId: { type: DataTypes.UUID, allowNull: false },
        storeId: { type: DataTypes.UUID, allowNull: false },
        rating: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 5 } },
        comment: { type: DataTypes.TEXT, allowNull: true }
        },
        {
        sequelize,
        modelName: 'Rating',
        tableName: 'Ratings',
        underscored: true,
        timestamps: true,
        indexes: [
            {
            unique: true,
            fields: ['user_id', 'store_id']
            }
        ]
        }
    );
    return Rating;
};
