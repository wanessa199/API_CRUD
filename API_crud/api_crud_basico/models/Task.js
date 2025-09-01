import { DataTypes } from "sequelize";
import sequelize from '../config/database.js';

const Task = sequelize.define('Task', {
    // O primeiro argumento é o nome do Modelo.
    // Por padrão, o Sequelize pluraliza este nome para criar o nome da tabela no banco de dados.
    // Portanto, nosso modelo 'Task' corresponderá a uma tabela chamada 'Task'.
    // Os atributos (colunas) do modelo são definidos no segundo argumento, um objeto.

    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false // 'allowNull: false' significa que este campo é obrigatório.
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true // 'allowNull: true' (o padrão) significa qie este campo é opcional.
    },
    completed: {
        type: DataTypes.BOOLEAN,
        defaultValue: false //Define um valor padrão para este campo.
    }
}, {
    // o terceiro argumento são opções adicionais do modelo.
    timestamps: true // Esta opção cria autometicamente os campos 'createdAt' e 'updatedAt'.
    // O sequelize gerenciará esses campos para nós, registrando quando
    // cada registro foi criado e atualizado pela ultima vez.
});

export default Task;