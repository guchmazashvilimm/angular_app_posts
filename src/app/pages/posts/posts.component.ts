import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './posts.component.html',
  styleUrls: ['./posts.component.css']
})
export class PostsComponent implements OnInit {
  posts: any[] = [];
  userId: string | null = null;
  loading = true;

  constructor(private apiService: ApiService, private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParamMap.subscribe(params => {
      this.userId = params.get('userId');
      this.loadPosts();
    });
  }

  loadPosts() {
    this.loading = true;

    if (this.userId) {
      this.apiService.getUserPosts(this.userId).subscribe(data => {
        this.posts = data;
        this.loading = false;
      });
    } else {
      this.apiService.getAllPosts().subscribe(data => {
        this.posts = data;
        this.loading = false;
      });
    }
  }
}
