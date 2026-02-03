const express = require('express');
const path = require('path');
const userController = require('./domain/users/controller');
const { removeById } = require('./domain/users/model');

const PORT = 5000;

const app = express();

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({extended: false}));

app.get('/users', userController.getAll)
app.post('/users/create', userController.create)
app.delete('/users/remove', userController.removeById)

app.listen(PORT, () => console.log('Server started on port ' + PORT))