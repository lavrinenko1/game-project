import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { GameControlsComponent } from './components/game-controls/game-controls.component';
import { GameGridComponent } from './components/game-grid/game-grid.component';
import { ResultModalComponent } from './components/result-modal/result-modal.component';
import { ScoreDisplayComponent } from './components/score-display/score-display.component';

@NgModule({
  declarations: [
    AppComponent,
    GameControlsComponent,
    GameGridComponent,
    ResultModalComponent,
    ScoreDisplayComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
