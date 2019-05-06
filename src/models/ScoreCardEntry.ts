export class ScoreCardEntry {
  id: string;
  name: string;
  par?: number;
  score?: number;

  constructor(id: string, name: string, par?: number, score?: number) {
    this.id = id;
    this.name = name;
    this.par = par;
    this.score = score;
  }
}
