import {Component, OnInit} from '@angular/core';
import {CellModel} from "../../models/cell.model";
import {Observable} from "rxjs";
import {GameStateModel} from "../../models/game-state.model";
import {GameService} from "../../services/game.service";

@Component({
  selector: 'app-game-grid',
  templateUrl: './game-grid.component.html',
  styleUrls: ['./game-grid.component.css']
})
export class GameGridComponent implements OnInit {
  state$!: Observable<GameStateModel>;

  constructor(
    private gameService: GameService
  ) {
  }

  ngOnInit() {
    this.state$ = this.gameService.$state
  }

  clickCell(cell: CellModel) {
    this.gameService.selectCell(cell)
  }

  trackByCellId(index: number, cell: CellModel): number {
    return cell.id
  }
}
