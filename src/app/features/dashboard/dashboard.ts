import { Component, computed, inject, signal, WritableSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { UserService } from '../../core/services/user.service-';
import { map } from 'rxjs';
import { RouterLink } from '@angular/router';
import { User } from '../../core/models/user.interface';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  private readonly userService = inject(UserService)
  searchTerm = signal('');
  allusersDetails = toSignal<User[]>(this.userService.getUsers().pipe(map((res: User[]) => {
    console.log(res);
    return res;
  })));

  // getUserById = (id: number) => computed(() =>
  //   this.allusersDetails()?.find(user => user.id === id)
  // );
  filteredUsers = computed(() => {
    const term = this.searchTerm().toLowerCase();
    return this.allusersDetails()?.filter(user =>
      user.name.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term)
    ) ?? [];
  });

}
