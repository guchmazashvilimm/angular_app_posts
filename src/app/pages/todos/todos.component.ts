import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todos.component.html',
  styleUrls: ['./todos.component.css']
})
export class TodosComponent implements OnInit {
  todos: any[] = [];
  loading = true;
  userId: string | null = null;
  constructor(private route: ActivatedRoute, private apiService: ApiService) {}

  ngOnInit() {
    this.route.queryParamMap.subscribe(params => {
      this.userId = params.get('userId');

      if (this.userId) {
        this.apiService.getUserTodos(this.userId).subscribe({
          next: (data) => {
            this.todos = data;
            this.loading = false;
          },
          error: (err) => {
            console.error('Error fetching todos:', err);
            this.loading = false;
          }
        });
      } else {
        this.todos = [];
        this.loading = false;
      }
    });
  }
}
