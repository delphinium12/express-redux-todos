const express = require('express');
const app = express();
const cors = require('cors');
require('dotenv').config();

app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3000;

let todos = [
    { id: 1, text: '에버랜드', isChk: false },
    { id: 2, text: '운동하기', isChk: false },
    { id: 3, text: '친구만나기', isChk: false },
    { id: 4, text: '놀이기구타기', isChk: false },
    { id: 5, text: '제주도 여행', isChk: false },
    { id: 6, text: '부산으로 GOGO', isChk: false },
];
let no = todos.length + 1;

app.get('/', (req, res) => {
    res.send(`일정관리 앱만들기`);
});

//조회
app.get('/todos', (req, res) => {
    res.send(todos);
});

//삭제
app.delete('/todos/:id', (req, res) => {
    const num = Number(req.params.id);
    todos = todos.filter((todo) => todo.id !== num);
    res.send(todos);
});

//추가
app.post('/todos', (req, res) => {
    const todo = {
        id: no++,
        text: req.body.text,
        isChk: false,
    };
    todos.push(todo);
    res.send(todos);
});

//수정
app.put('/todos/:id', (req, res) => {
    const num = Number(req.params.id);
    const todoItem = todos.find((todo) => todo.id === num);
    if (todoItem) {
        todoItem.isChk = !todoItem.isChk;
    }
    res.send(todos);
});

app.listen(PORT, () => {
    console.log(`서버시작 ${PORT}`);
});
