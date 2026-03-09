import { DataTypes } from 'sequelize';
import { sequelize } from '../database/database.js';
import { Status } from '../constants/index.js';
import { Task } from './task.js';
import { encriptar } from '../common/bcrypt.js';


export const User = sequelize.define("user", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notNull: {
                msg: 'Ingrese Username',
            },
        },
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notNull: {
                msg: 'Ingrese Password',
            },
        },
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: Status.ACTIVE,
        validate: {
            isIn: {
                args: [[Status.ACTIVE, Status.INACTIVE]],
                msg: `El status debe ser ${Status.ACTIVE} o ${Status.INACTIVE}`,
            },
        },
    },
});

User.hasMany(Task);
Task.belongsTo(User);

/*User.hasMany(Task, {
    foreignKey: 'user_id',
    sourceKey: 'id',
});

Task.belongsTo(User, {
    foreignKey: 'user_id',
    sourceKey: 'id',
});*/

User.beforeCreate(async (user) => {
    user.password = await encriptar(user.password)
});

User.beforeUpdate(async (user) => {
    user.password = await encriptar(user.password);
});


