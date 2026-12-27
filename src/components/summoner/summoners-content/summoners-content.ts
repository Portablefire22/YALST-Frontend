import {Component, input} from '@angular/core';
import {ChampionOverview} from "../champion-overview/champion-overview";
import {MatchHistory} from "../match-history/match-history";
import {SummonerDto} from '../../../services/riot-service/dtos/summoner-dto';
import {RankedGraph} from '../ranked-graph/ranked-graph';
import {RankDto} from '../../../services/riot-service/dtos/matches/rank-dto/rank-dto';

@Component({
  imports: [
    ChampionOverview,
    MatchHistory,
    RankedGraph
  ],
  selector: 'app-summoners-content',
  styleUrl: './summoners-content.css',
  templateUrl: './summoners-content.html',
})
export class SummonersContent {
  summoners = input.required<SummonerDto[]>();
  rankHistory = input.required<RankDto[]>();
}
