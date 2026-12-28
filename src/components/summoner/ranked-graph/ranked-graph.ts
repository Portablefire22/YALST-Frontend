import {Component, Inject, input, SimpleChanges, ViewChild, viewChild} from '@angular/core';
import {RankDto} from '../../../services/riot-service/dtos/matches/rank-dto/rank-dto';
import {AgCharts} from 'ag-charts-angular';

import {AgChartOptions, AgLineSeriesOptions, AgChartThemeName} from "ag-charts-community";
import {Dictionary} from '../../../interfaces/dictionary/dictionary';
import {min} from 'rxjs';
import {ThemeService} from '../../../services/theme/theme-service';

@Component({
  imports: [
    AgCharts
  ],
  selector: 'app-ranked-graph',
  styleUrl: './ranked-graph.css',
  templateUrl: './ranked-graph.html',
})
export class RankedGraph {

  rankHistory = input.required<RankDto[]>();

  public options: AgChartOptions;

  public last100: boolean = true;

  @ViewChild('chartContainer')
  chartContainer!: HTMLDivElement | null;

  constructor(@Inject (ThemeService) private themeService: ThemeService) {
    this.options = {
      data: [],
      container: this.chartContainer,
      width: 100
    };
  }

  getRandomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  public OnButtonClick() {
    this.last100 = !this.last100;
    const button = document.querySelector("#last-button") as HTMLElement;
    const content = this.last100? "Show All" : "Show Last 100";
    button.textContent = content;
    this.OnChange();
  }

  public OnChange() {
    const ele = document.querySelector("#ranked-graph") as HTMLElement;
    const back = document.querySelector("#ranked-graph-background") as HTMLElement;
    var history = this.rankHistory();
    if (history.length <= 1) {
      back.style.display = "none";
      return;
    }

    back.style.display = "";
    if (this.last100) history = history.slice(-100);

    for (const rankDto of history) {
      rankDto.games = rankDto.wins + rankDto.losses;
      rankDto.totalLp = RankDto.TotalLp(rankDto);
    }

    const button = document.querySelector("#last-button") as HTMLElement;


    this.options = {
      data: history,
      container: ele,
      width: ele.clientWidth,
      height: (ele.clientHeight * 0.8) - button.clientHeight,
      theme: {
        params: {
          textColor: 'var(--text)',
          backgroundColor: 'var(--background-color)',
        }
      },
      background: {
        visible: false,
      },
      axes: {
        y: {
          type: "number",
          label: {
            formatter: ({value}) => {
              /*if (value <= 2800) return value % 400;
              return value - 2800;*/
              const str = RankDto.TotalLpToString(value);
              if (str === "Apex") return value - 2800;
              return str;
            }
          },
          interval: {
            step: 100
          }
        },
        x: {
          reverse: true,
        },
      },

      series: [
        {
          type: "line",
          xKey: "games",
          yKey: "totalLp",

          marker: {
            enabled: false
          },
          /*  marker: {
              itemStyler: params => {
                var lp = Number(params.yValue);
                if (lp < 400) return {fill: "#5c5652"}
                if (lp < 800) return {fill: "#cd7f32"}
                if (lp < 1200) return {fill: "#c0c0c0"}
                if (lp < 1600) return {fill: "#ffd700"}
                if (lp < 2000) return {fill: "#4fd1c5"}
                if (lp < 2400) return {fill: "#10b981"}
                if (lp < 2800) return {fill: "#b9f2ff"}
                return {fill: "#9d4edd"}
              }
            },*/

          segmentation: {
            key: "y",
            segments: [
              {
                stop: 400,
                stroke: "#5c5652",
              },
              {
                stop: 800,
                stroke: "#cd7f32",
              },
              {
                stop: 1200,
                stroke: "#c0c0c0",
              },
              {
                stop: 1600,
                stroke: "#ffd700",
              },
              {
                stop: 2000,
                stroke: "#4fd1c5",
              },
              {
                stop: 2400,
                stroke: "#10b981",
              },
              {
                stop: 2800,
                stroke: "#b9f2ff",
              },
              {
                stroke: "#9d4edd",
              },
            ]
          }
        }
      ]
    };

  }

  ngOnChanges() {
    this.OnChange();
  }

}
