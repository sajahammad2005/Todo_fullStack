import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Todo } from '../models/todo';


@Injectable({
  providedIn: 'root'
})


export class TodoService {

  private http = inject(HttpClient);

  private api = '/api/todos';


  getAll(): Observable<Todo[]> {

    return this.http.get<Todo[]>(this.api);

  }


  add(title: string): Observable<Todo> {

    return this.http.post<Todo>(
      this.api,
      { title }
    );

  }


  updateStatus(
    id: number,
    completed: boolean
  ): Observable<Todo> {

    return this.http.patch<Todo>(
      `${this.api}/${id}`,
      { completed }
    );

  }


  updateTitle(
    id: number,
    title: string
  ): Observable<Todo> {

    return this.http.patch<Todo>(
      `${this.api}/${id}/title`,
      { title }
    );

  }


  delete(id: number): Observable<void> {

    return this.http.delete<void>(
      `${this.api}/${id}`
    );

  }

}