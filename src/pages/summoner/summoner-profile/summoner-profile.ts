import {Component, Inject} from '@angular/core';
import {SingleSummoner} from '../../../components/summoner/single-summoner/single-summoner';
import {ActivatedRoute} from '@angular/router';
import {map} from 'rxjs';
import {Meta} from '@angular/platform-browser';

@Component({
  imports: [
    SingleSummoner
  ],
  selector: 'app-summoner-profile',
  styleUrl: './summoner-profile.css',
  templateUrl: './summoner-profile.html',
})
export class SummonerProfile {


  constructor(@Inject(ActivatedRoute) private activatedRoute: ActivatedRoute,
              @Inject(Meta) private meta: Meta,) {
  }

  ngOnInit() {
    const snapshot = this.activatedRoute.snapshot;
    const name = (snapshot.params["combined"] as string).replace('-', '#');
    const region = snapshot.params["region"];
    this.meta.updateTag({
      content: `${name} (${region})`,
      property: "og:title",
    })

    const split = name.split('#');
    const username = split[0];
    const tagline = split[1];

    this.meta.updateTag({
      property: "og:image",
      content: `https://api.kitten.rs/summoner/image?gamename=${username}&tagline=${tagline}&region=${region}`,
    })

  }

}
