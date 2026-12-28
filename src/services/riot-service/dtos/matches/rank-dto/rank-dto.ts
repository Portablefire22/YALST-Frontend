export class RankDto {
  constructor(time: number, queueType: string, tier: string, rank: number, wins: number, losses: number, leaguePoints: number) {
    this.time = time;
    this.queueType = queueType;
    this.tier = tier;
    this.rank = rank;
    this.wins = wins;
    this.losses = losses;
    this.leaguePoints = leaguePoints;
    this.games = wins + losses;
    this.totalLp = 0;
  }
  time: number;
  queueType: string;
  tier: string;
  rank: number;
  wins: number;
  losses: number;
  leaguePoints: number;
  games: number;
  totalLp: number;

  public static HighestRank(rank1: RankDto, rank2: RankDto): RankDto {
    const total1 = RankDto.TotalLp(rank1);
    const total2 = RankDto.TotalLp(rank2);
    return total1 >= total2? rank1 : rank2;
  }

  public static toRankedString(rank: RankDto): string {
    let result = rank.tier;
    if (rank.tier == "Master" || rank.tier == "Grandmaster" || rank.tier == "Challenger") {
      return result;
    }
    result += ` ${this.NumberToDivision(rank.rank)}`
    return result;
  }

  public static NumberToDivision(rank: number) : string {
    switch (rank) {
      case 1:
        return "IV";
      case 2:
        return "III";
      case 3:
        return "II";
      case 4:
        return "I";
    }
    return "";
  }

  public static TotalLp(rank: RankDto): number {
    let tier = this.TierToNumber(rank.tier);
    if (tier >= 7) {
      return (7 * 400) + rank.leaguePoints;
    }
    return (tier * 400) + ((rank.rank - 1) * 100) + rank.leaguePoints
  }

  private static TierToNumber(tier: string) : number {
    switch (tier) {
      case "Iron":
        return 0;
      case "Bronze":
        return 1;
      case "Silver":
        return 2;
      case "Gold":
        return 3;
      case "Platinum":
        return 4;
      case "Emerald":
        return 5;
      case "Diamond":
        return 6;
      case "Master":
        return 7;
      case "Grandmaster":
        return 8;
      case "Challenger":
        return 9;
    }
    return -1;
  }

  private static NumberToTier(tier: number) : string {
    switch (tier) {
      case 0:
        return "Iron";
        case 1:
          return "Bronze";
          case 2:
            return "Silver";
            case 3:
              return "Gold";
              case 4:
                return "Platinum";
                case 5:
                  return "Emerald";
                  case 6:
      return "Diamond";
    }
    return "Apex";
  }

  static TotalLpToString(totalLp: number) : string {
    const tier = Math.floor(totalLp / 400);
    let str = this.NumberToTier(tier);
    const div = 1 + Math.floor((totalLp % 400) / 100);
    if (str === "Apex") return str;
    str += ` ${this.NumberToDivision(div)}`;
    return str;
  }

}
