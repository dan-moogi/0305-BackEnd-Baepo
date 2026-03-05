const express = require('express');
const Todo = require('../models/Todo');

const router = express.Router();

// 할 일 생성: POST /api/todos
router.post('/', async (req, res) => {
  try {
    const { title, description, dueDate } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'title은(는) 필수입니다.' });
    }

    const todo = await Todo.create({
      title: title.trim(),
      description,
      dueDate,
    });

    return res.status(201).json(todo);
  } catch (error) {
    console.error('할 일 생성 오류:', error);
    return res.status(500).json({ message: '할 일 생성 중 오류가 발생했습니다.' });
  }
});

// 할 일 전체 조회: GET /api/todos
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    return res.json(todos);
  } catch (error) {
    console.error('할 일 조회 오류:', error);
    return res.status(500).json({ message: '할 일 조회 중 오류가 발생했습니다.' });
  }
});

// 단일 할 일 조회: GET /api/todos/:id
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findById(id);

    if (!todo) {
      return res.status(404).json({ message: '해당 할 일을 찾을 수 없습니다.' });
    }

    return res.json(todo);
  } catch (error) {
    console.error('단일 할 일 조회 오류:', error);
    return res.status(500).json({ message: '할 일 조회 중 오류가 발생했습니다.' });
  }
});

// 할 일 수정: PUT /api/todos/:id
// 전체 필드(title, description, dueDate, completed)를 갱신
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, dueDate, completed } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'title은(는) 필수입니다.' });
    }

    const todo = await Todo.findByIdAndUpdate(
      id,
      {
        title: title.trim(),
        description,
        dueDate,
        completed,
      },
      { new: true }
    );

    if (!todo) {
      return res.status(404).json({ message: '해당 할 일을 찾을 수 없습니다.' });
    }

    return res.json(todo);
  } catch (error) {
    console.error('할 일 수정 오류:', error);
    return res.status(500).json({ message: '할 일 수정 중 오류가 발생했습니다.' });
  }
});

// 할 일 부분 수정(예: 완료 여부만): PATCH /api/todos/:id
router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const update = req.body; // 필요한 필드만 보냄

    if (update.title && !update.title.trim()) {
      return res.status(400).json({ message: 'title은(는) 빈 문자열일 수 없습니다.' });
    }

    if (update.title) {
      update.title = update.title.trim();
    }

    const todo = await Todo.findByIdAndUpdate(id, update, { new: true });

    if (!todo) {
      return res.status(404).json({ message: '해당 할 일을 찾을 수 없습니다.' });
    }

    return res.json(todo);
  } catch (error) {
    console.error('할 일 부분 수정 오류:', error);
    return res.status(500).json({ message: '할 일 수정 중 오류가 발생했습니다.' });
  }
});

// 할 일 삭제: DELETE /api/todos/:id
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findByIdAndDelete(id);

    if (!todo) {
      return res.status(404).json({ message: '해당 할 일을 찾을 수 없습니다.' });
    }

    return res.status(204).send();
  } catch (error) {
    console.error('할 일 삭제 오류:', error);
    return res.status(500).json({ message: '할 일 삭제 중 오류가 발생했습니다.' });
  }
});

module.exports = router;
