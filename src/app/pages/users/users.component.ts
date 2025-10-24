import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  filteredUsers: any[] = [];
  searchText: string = '';
  loading: boolean = true;

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit() {
    this.api.getUsers().subscribe(data => {
      this.users = data;
      this.filteredUsers = data; // initially show all
      this.loading = false;
    });
  }

  getFirstName(fullName: string): string {
    return fullName.split(' ')[0];
  }

  getLastName(fullName: string): string {
    return fullName.split(' ')[1] || '';
  }

  goToPosts(userId: number) {
    this.router.navigate(['/post'], { queryParams: { userId } });
  }

  viewTodos(userId: number) {
    this.router.navigate(['/todos'], { queryParams: { userId } });
  }

  filterUsers() {
    const search = this.searchText.toLowerCase().trim();
    this.filteredUsers = this.users.filter(user =>
      user.name.toLowerCase().includes(search) ||
      user.email.toLowerCase().includes(search)
    );
  }
}
