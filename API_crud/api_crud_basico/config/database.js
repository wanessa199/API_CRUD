import { Sequelize } from 'sequelize';

//Criamos uma nova instância do Sequelize, que representa a conexão com o banco.
const sequelize = new Sequelize({
    dialect: 'sqlite',          //Informamos que estamos usando o dialeto (a "língua") do SQLite.
    storage: './database.sqlite' //Especificamos o caminho do arquivo onde o banco de dados será salvo.
    // O sequelize criará este arquivo para nós se ele não existir.
});

// Exportamos a instância configurada para que possamos usá-la em outras partes da nossa aplicação.
export default sequelize;