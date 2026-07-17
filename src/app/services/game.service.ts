import {Injectable} from '@angular/core';
import {CellStateEnum, playersListEnum} from "../enums/application.enum";
import {CellModel} from "../models/cell.model";
import {BehaviorSubject} from "rxjs";
import {GameStateModel} from "../models/game-state.model";

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private size = 100;
  private timer: number | null = null;
  private subjectState = new BehaviorSubject<GameStateModel>(this.initGame());
  $state = this.subjectState.asObservable();
  private finalScore = 10;
  private resultDelay = 300;

  initGame() {
    return {
      grid: Array.from({length: this.size}, (item, index) => ({
        id: index,
        state: CellStateEnum.Disabled
      })),
      playerScore: 0,
      computerScore: 0,
      time: 0,
      activeId: null,
      isActive: false,
      winner: null
    }
  }

  startGame() {
    this.clearTimer()
    this.subjectState.next(this.initGame())
    const state = this.subjectState.getValue()
    this.subjectState.next({...state, isActive: true})
    this.startNewGame()
  }

  clearTimer() {
    if (this.timer !== null) {
      window.clearTimeout(this.timer)
      this.timer = null
    }
  }

  startNewGame() {
    const state = this.subjectState.getValue()
    if (state.winner !== null || !state.isActive) return;

    const activeId = Math.floor(Math.random() * this.size)
    const grid = Array.from({length: this.size}, (item, index) => ({
      id: index,
      state: index === activeId ? CellStateEnum.Active : CellStateEnum.Default
    }))

    const time = 1000 + Math.floor(Math.random() * 1500);
    this.subjectState.next({
      ...state,
      grid,
      activeId,
      time,
      isActive: true,
      winner: null
    })
    this.clearTimer();
    this.timer = window.setTimeout(() => this.gameOver(), time)
  }

  gameOver() {
    const state = this.subjectState.getValue()
    if (!state.isActive || state.activeId === null) return;

    this.clearTimer();
    const updateGrid = state.grid.map((item: CellModel) => {
      if (item.id === state.activeId) {
        return {
          ...item,
          state: CellStateEnum.Fail
        }
      }
      if (item.state === CellStateEnum.Active) {
        return {
          ...item,
          state: CellStateEnum.Default
        }
      }
      return item
    })

    const computerScore = state.computerScore + 1
    const winner = computerScore >= this.finalScore ? playersListEnum.Computer : null;
    const nextState: GameStateModel = {
      ...state,
      grid: winner !== null ? updateGrid.map((cell) => ({
        ...cell,
        state: CellStateEnum.Disabled
      })) : updateGrid,
      computerScore,
      activeId: null,
      isActive: winner === null,
      winner
    }
    this.subjectState.next(nextState)
    if (winner === null) {
      this.timer = window.setTimeout(() => this.startNewGame(), this.resultDelay)
    }
  }

  selectCell(cell: CellModel) {
    const state = this.subjectState.getValue()
    if (!cell || !state.isActive || cell.id !== state.activeId) return;
    this.clearTimer()
    const updateGrid = state.grid.map((item: CellModel) => ({
      ...item,
      state: item.id === cell.id ? CellStateEnum.Success : CellStateEnum.Default
    }))
    const playerScore = state.playerScore + 1;
    const winner = playerScore >= this.finalScore ? playersListEnum.Player : null;
    const nextState: GameStateModel = {
      ...state,
      grid: winner !== null ? updateGrid.map((cell) => ({
        ...cell,
        state: CellStateEnum.Disabled
      })) : updateGrid,
      playerScore,
      activeId: null,
      isActive: winner === null,
      winner
    }
    this.subjectState.next(nextState)
    if (winner === null) {
      this.timer = window.setTimeout(() => this.startNewGame(), this.resultDelay)
    }
  }
}
