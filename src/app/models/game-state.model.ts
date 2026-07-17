import {CellModel} from "./cell.model";
import {playersListEnum} from "../enums/application.enum";

export interface GameStateModel {
  grid: CellModel[],
  playerScore: number;
  computerScore: number;
  time: number;
  activeId: number | null;
  isActive: boolean;
  winner: playersListEnum.Player | playersListEnum.Computer | null
}
