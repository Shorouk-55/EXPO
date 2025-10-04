import { Component, inject, input } from '@angular/core';
import { UserService } from '../../core/services/user.service-';
import { ActivatedRoute } from '@angular/router';
import { toObservable } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { User } from '../../core/models/user.interface';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details {
  private readonly userService = inject(UserService)
  private readonly activatedRoute = inject(ActivatedRoute);
  user?: User;
  id = input('id');
  user$ = toObservable(this.userService.storeAllData);
  ngOnInit(): void {
    const userId = this.activatedRoute.snapshot.paramMap.get('id') || null;
    if (this.userService.storeAllData().length === 0) {
      this.userService.getUsers().subscribe(() => {
        this.loadUser(Number(userId))
      })
    } else {
      this.loadUser(Number(userId))
    }

  }

  loadUser(userId: number | null) {
    this.user$.pipe(
      map((users: User[]) => users.find(user => user.id === Number(userId))),
      filter((user): user is User => user !== undefined)
    ).subscribe(
      (user) => this.user = user
    )
  }
  // // userDetails = toSignal(this.userService.getSpacificUser(Number(this.userId)))
  // getDetails(id: number) {
  //   toObservable(this.userService.storeAllData()).pipe(map((users: User[]) => users.find(user => user.id === id))).subscribe(
  //     (user) => console.log(user)
  //   )
  // }

  // ngOnInit(): void {
  //   console.log(this.id());
  //   console.log(this.getDetails(+this.id()));
  // }
}
