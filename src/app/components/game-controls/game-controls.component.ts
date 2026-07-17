import {Component, OnInit} from '@angular/core';
import {Observable} from "rxjs";
import {GameStateModel} from "../../models/game-state.model";
import {GameService} from "../../services/game.service";

@Component({
  selector: 'app-game-controls',
  templateUrl: './game-controls.component.html',
  styleUrls: ['./game-controls.component.css']
})
export class GameControlsComponent implements OnInit {
  state$!: Observable<GameStateModel>;

  constructor(
    private gameService: GameService
  ) {
  }

  ngOnInit() {
    this.state$ = this.gameService.$state
  }

  startGame() {
    this.gameService.startGame();
  }
}
