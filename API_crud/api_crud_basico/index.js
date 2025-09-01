// 1. Importar as ferramentas necessárias
import express from 'express';
import cors from 'cors';
import sequelize from './config/database.js'; // <-- IMPORTAR CONEXÃO
import Task from './models/Task.js'; // <-- importar modelo task

// 2. Inicializar o Express
const app = express();
const port = 3333; // A porta onde nosso servidor irá rodar

// 3. Configurar os Middlewares
 app.use(cors()); // Habilita o CORS para que requisições de outras origens sejam aceitas
 app.use(express.json()); // Habilita o servidor a entender requisições com o corpo no formato JSON

//TESTAR A CONEXÃO COM O BANCO DE DADOS
try {
   await sequelize .authenticate()
   console.log('Conexão com o banco de dados estabelecida com sucesso.');
} catch (error) {
   console.log.error('Não foi possível conectar ao banco de dados:', error);
}

try {
   await sequelize.authenticate();
   console.log('Conexão com o banco de dados estabelecidas com sucesso.')
// Sincroniza os modelos com o banco de dados
	await sequelize.sync(); // <-- ADICIONAR ESTA LINHA
	console.log("Todos os modelos foram sincronizados com sucesso.");
} catch (error) {
	console.error('Não foi possível conectar e sincronizar o banco de dados:', error);
}

 // 4. Definir uma rota de teste
 app.get('/', (req, res) => {
    res.send('API CRUD está no ar e funcionando!');
 });

 // ROTA PARA CRIAR UMA NOVA TAREFA (CREATE)
app.post('/tasks', async (request, response) => {

	try {
		const { title, description, completed } = request.body;
		const newTask = await Task.create({ title, description, completed });
		response.status(201).json(newTask);
	} catch (error) {
		response.status(400).json({ message: 'Erro ao criar a tarefa', error: error.message });
	}
});
// ROTA PARA LER TODAS AS TAREFAS (READ)
app.get('/tasks', async (request, response) => {
   	try {
		const tasks = await Task.findAll();
		response.status(200).json(tasks);
	} catch (error) {
		response.status(500).json({ message: 'Erro ao buscar as tarefas', error: error.message });
	}
})

// ROTA PARA LER UMA TAREFA ESPECÍFICA PELO ID (READ)

app.get('/tasks/:id', async (request, response) => {
	try {
		const { id } = request.params;
		const task = await Task.findByPk(id); // findByPk = Find by Primary Key
		if (task) {
			response.status(200).json(task);
		} else {
			response.status(404).json({ message: 'Tarefa não encontrada' });
		}
	} catch (error) {
		response.status(500).json({ message: 'Erro ao buscar a tarefa', error: error.message });
	}
});

// ROTA PARA ATUALIZAR UMA TAREFA (UPDATE)
app.put('/tasks/:id', async (request, response) => {
	try {
		const { id } = request.params;
		const { title, description, completed } = request.body;
		const task = await Task.findByPk(id);
		if (task) {
			// Atualiza os campos da tarefa com os novos valores
			task.title = title;
			task.description = description;
			task.completed = completed;
			await task.save(); // Salva as alterações no banco de dados
			response.status(200).json(task);
		} else {
			response.status(404).json({ message: 'Tarefa não encontrada' });
		}
	} catch (error) {
		response.status(400).json({ message: 'Erro ao atualizar a tarefa', error: error.message })
	}
});

// ROTA PARA DELETAR UMA TAREFA (DELETE)
app.delete('/tasks/:id', async (request, response) => {
	try {
		const { id } = request.params;
		const task = await Task.findByPk(id);
		if (task) {
			await task.destroy(); // Remove a tarefa do banco de dados
			response.status(204).send(); // 204 No Content - sucesso, sem corpo de resposta
		} else {
			response.status(404).json({ message: 'Tarefa não encontrada' });
		}
	} catch (error) {
		response.status(500).json({ message: 'Erro ao deletar a tarefa', error: error.message });
	}
});

 //5. Iniciar o servidor para ouvir as requisições
 app.listen(port, () =>{
   console.log(`Servidor rodando em http://localhost:${port}`)
 });