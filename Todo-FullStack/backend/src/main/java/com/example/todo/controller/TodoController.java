package com.example.todo.controller;

import com.example.todo.entity.Todo;
import com.example.todo.service.TodoService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "http://localhost:4200")

public class TodoController {

    private final TodoService service;

    public TodoController(TodoService service) {

        this.service = service;

    }

    public record CreateRequest(

            @NotBlank @Size(max = 255) String title

    ) {
    }

    public record StatusRequest(

            @NotNull Boolean completed

    ) {
    }

    @GetMapping
    public List<Todo> getAllTodos() {

        return service.getAllTodos();

    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)

    public Todo addTodo(
            @Valid @RequestBody CreateRequest request) {

        return service.addTodo(request.title());

    }

    @PatchMapping("/{id}")

    public Todo updateStatus(
            @PathVariable("id") Long id,
            @Valid @RequestBody StatusRequest request) {

        return service.updateStatus(
                id,
                request.completed());

    }

    @PatchMapping("/{id}/title")

    public Todo updateTitle(
            @PathVariable("id") Long id,
            @Valid @RequestBody CreateRequest request) {

        return service.updateTitle(
                id,
                request.title());

    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)

    public void deleteTodo(
            @PathVariable("id") Long id) {

        service.deleteTodo(id);

    }

}