const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const todoRouter = require('./Routers/todoRouter');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/test';

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Node.js 백엔드 서버가 정상 동작 중입니다.' });
});

// 할 일 관련 라우터
app.use('/api/todos', todoRouter);

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI, {
      // 필요한 경우 옵션 추가 가능
    });
    console.log('몽고DB 연결성공');

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('몽고DB 연결 실패:', error.message);
    process.exit(1);
  }
}

startServer();
