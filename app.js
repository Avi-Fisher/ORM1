import { DataTypes, Sequelize } from "sequelize";


const sequelize = new Sequelize(
    
    "orm1",
    "root",
    "",

    {
    dialect: "mysql",
    
    host: 'localhost',
    port: 3306,
});


const orm = sequelize.define("user", {

    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING },
    email: { type: DataTypes.STRING },
});

const jane = await orm.create({name:"Avi-fisher",email:"AAAA@gmail.com"})



await sequelize.authenticate();
await sequelize.sync()


