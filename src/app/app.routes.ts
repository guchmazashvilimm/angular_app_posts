import { Routes } from '@angular/router';
import { UsersComponent } from './pages/users/users.component';
import { PostsComponent } from './pages/posts/posts.component';
import { PostComponent } from './pages/post/post.component';
import { TodosComponent } from './pages/todos/todos.component';
import { PromotionsComponent } from './pages/promotions/promotions.component';

export const routes: Routes = [
  // { path: '', component:  },
  { path: 'users', component: UsersComponent },
  { path: 'posts', component: PostsComponent },
  {path: 'post', component: PostComponent},
  { path: 'todos', component: TodosComponent },
  { path: 'promotions', component: PromotionsComponent },
];
