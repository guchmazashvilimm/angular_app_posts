import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

type WeekType = "I" | "II" | "III" | "IV";
interface LeaderboardItem {
  customerId: number;
  loginName: string;
  place: number;
  week: WeekType;
}
@Component({
  selector: 'app-leaderboard',
  templateUrl: './leaderboard.component.html',
  styleUrls: ['./leaderboard.component.css'],
  imports: [FormsModule,CommonModule]
})
export class LeaderboardComponent implements OnInit {
  weekTypes: (WeekType | 'ALL')[] = ["I", "II", "III", "IV", "ALL"];
  activeWeek: WeekType | 'ALL' = 'ALL';
  leaderboard: LeaderboardItem[] = [];
  filteredLeaderboard: LeaderboardItem[] = [];

  ngOnInit() {
    this.generateLeaderboard();
    this.filteredLeaderboard = [...this.leaderboard];
  }

  generateLeaderboard() {
    const weekTypesArray: WeekType[] = ["I", "II", "III", "IV"];
    
    for (let week of weekTypesArray) {
      for (let i = 1; i <= 10; i++) {
        this.leaderboard.push({
          customerId: Math.floor(Math.random() * 1000),
          loginName: `User${Math.floor(Math.random() * 1000)}`,
          place: i,
          week: week
        });
      }
    }
  }

  filterByWeek(week: WeekType | 'ALL') {
    this.activeWeek = week;
    if (week === 'ALL') {
      this.filteredLeaderboard = [...this.leaderboard];
    } else {
      this.filteredLeaderboard = this.leaderboard.filter(item => item.week === week);
    }
  }
}
