import { DataTypes, Sequelize } from "sequelize";


const sequelize = new Sequelize(

    "courses_db",
    "root",
    "",

    {
        dialect: "mysql",
        host: 'localhost',
        port: 3306,
    });


const course = sequelize.define("courses", {

    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    hours: { type: DataTypes.INTEGER, allowNull: false },
    is_active: { type: DataTypes.BOOLEAN, defaultValue: true }
});





await sequelize.authenticate();
await sequelize.sync()


// const jane = await course.create({ name: "Yair", hours: 72,is_active:false })
// console.log("Added course with id: ", jane.dataValues.id);


// const data = await course.findAll({
//     where: { is_active: true }
// })

// let A = []
// data.forEach((e)=> A.push(e.dataValues))

// console.log(A);
