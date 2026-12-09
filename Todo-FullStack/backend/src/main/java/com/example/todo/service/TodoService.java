package com.example.todo.service;

import com.example.todo.entity.Todo;
import com.example.todo.repository.TodoRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.util.List;

@Service
@Transactional

public class TodoService {

    private final TodoRepository repository;

    public TodoService(TodoRepository repository) {

        this.repository = repository;

    }

    @Transactional(readOnly = true)

    public List<Todo> getAllTodos() {

        return repository.findAllByOrderByIdAsc();

    }

    public Todo addTodo(String title) {

        Todo todo = new Todo();

        todo.setTitle(title.trim());

        todo.setCompleted(false);

        return repository.save(todo);

    }

    public Todo updateStatus(
            Long id,
            boolean completed) {

        Todo todo = find(id);

        todo.setCompleted(completed);

        return repository.save(todo);

    }

    public Todo updateTitle(
            Long id,
            String title) {

        Todo todo = find(id);

        todo.setTitle(title.trim());

        return repository.save(todo);

    }

    public void deleteTodo(Long id) {

        repository.delete(find(id));

    }

    private Todo find(Long id) {

        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Task not found"));

    }

}