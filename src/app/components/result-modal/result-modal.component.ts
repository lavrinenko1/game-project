import {Component, OnInit} from '@angular/core';
import {GameStateModel} from "../../models/game-state.model";
import {GameService} from "../../services/game.service";
import {playersListEnum} from "../../enums/application.enum";
import {Observable} from "rxjs";

@Component({
  selector: 'app-result-modal',
  templateUrl: './result-modal.component.html',
  styleUrls: ['./result-modal.component.css']
})
export class ResultModalComponent implements OnInit {
  state$!: Observable<GameStateModel>;
  playersListEnum = playersListEnum;

  constructor(
    private gameService: GameService
  ) {
  }

  ngOnInit() {
    this.state$ = this.gameService.$state
  }

  startGame(): void {
    this.gameService.startGame();
  }
}
