require('dotenv').config();

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mysql = require('mysql2');
const path = require('path');
const jwt = require('jsonwebtoken'); 

const app = express();
const port = process.env.PORT || 5001;

// JWT secret key 확인
if (!process.env.JWT_SECRET) {
   console.error('JWT_SECRET is not defined in .env file');
   process.exit(1);
}

// CORS 설정
app.use(cors({
   origin: '*',
   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
   allowedHeaders: ['Content-Type', 'Authorization'],
   credentials: true
}));

app.options('/api/signup', cors()); 

// body-parser 설정
app.use(bodyParser.json());

// MySQL 연결 풀 생성
const pool = mysql.createPool({
   host: process.env.DB_HOST,
   user: process.env.DB_USER,
   password: process.env.DB_PASSWORD,
   database: process.env.DB_NAME,
});

// 전역 변수 설정
global.pool = pool;
global.jwt = jwt;
global.secretKey = process.env.JWT_SECRET;

// API 라우트 설정
app.use('/api', require('./routes/api'));

// React 정적 파일 제공
app.use(express.static(path.join(__dirname, 'build')));
app.get('*', (req, res) => {
   res.sendFile(path.join(__dirname, 'build', 'index.html'), (err) => {
       if (err) {
           console.error('React 정적 파일 제공 실패:', err);
           res.status(500).send('Internal Server Error');
       }
   });
});

// 서버 시작
app.listen(port, () => {
   console.log(`서버가 http://localhost:${port}에서 실행 중입니다.`);
});