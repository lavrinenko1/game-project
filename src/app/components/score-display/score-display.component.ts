import {Component, OnInit} from '@angular/core';
import {GameStateModel} from "../../models/game-state.model";
import {GameService} from "../../services/game.service";
import {Observable} from "rxjs";

@Component({
  selector: 'app-score-display',
  templateUrl: './score-display.component.html',
  styleUrls: ['./score-display.component.css']
})
export class ScoreDisplayComponent implements OnInit {
  state$!: Observable<GameStateModel>;

  constructor(
    private gameService: GameService
  ) {
  }

  ngOnInit() {
    this.state$ = this.gameService.$state
  }
}
