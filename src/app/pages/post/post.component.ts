import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-post',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.css']
})
export class PostComponent implements OnInit {
  posts: any[] = [];
  loading = true;
  selectedPost: any = null;
  userId: string | null = null;

  constructor(private route: ActivatedRoute, private userService: ApiService) {}

  ngOnInit() {
    this.route.queryParamMap.subscribe(params => {
      this.userId = params.get('userId');

      if (this.userId) {
        this.userService.getUserPosts(this.userId).subscribe({
          next: data => {
            this.posts = data;
            this.loading = false;
          },
          error: err => {
            console.error('Error fetching user posts:', err);
            this.loading = false;
          }
        });
      } else {
        this.userService.getAllPosts().subscribe({
          next: data => {
            this.posts = data;
            this.loading = false;
          },
          error: err => {
            console.error('Error fetching posts:', err);
            this.loading = false;
          }
        });
      }
    });
  }

  openPopup(post: any) {
    this.selectedPost = post;
  }

  closePopup() {
    this.selectedPost = null;
  }
}
