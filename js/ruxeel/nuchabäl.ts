import { TypedEmitter } from "tiny-typed-emitter";
import merge from "deepmerge";

import _retamabälChabäl from "./retamabäl/ch'ab'äl.json" with { type: "json" };
import _retamabälTzibanem from "./retamabäl/tzib'.json" with { type: "json" };
import type {
  RubanikilEtamabälChabäl,
  RubanikilEtamabälTzibanem,
  RubanikilKetamabälTaqChabäl,
  RubanikilKetamabälTaqTzibanem,
} from "./rubanikil.ts";

import type { Suivi } from "@constl/interface";

export class Nuchabäl {
  retamabälChabälRokasinel: RubanikilKetamabälTaqChabäl;
  retamabälTzibanemRokasinel: RubanikilKetamabälTaqTzibanem;

  événements: TypedEmitter;

  constructor() {
    this.retamabälChabälRokasinel = {};
    this.retamabälTzibanemRokasinel = {};

    this.événements = new TypedEmitter();
  }

  get retamabälChabäl(): RubanikilKetamabälTaqChabäl {
    return merge(_retamabälChabäl, this.retamabälChabälRokasinel);
  }

  get retamabälTzibanem(): RubanikilKetamabälTaqTzibanem {
    return merge(_retamabälTzibanem, this.retamabälTzibanemRokasinel);
  }

  xujalRi() {
    this.événements.emit("xujalRi'");
  }

  tajunumajKetamabälTaqChabäl(retamabäl: RubanikilKetamabälTaqChabäl) {
    this.retamabälChabälRokasinel = retamabäl;
    this.xujalRi();
  }

  tajunumajKetamabälTaqTzibanem(retamabäl: RubanikilKetamabälTaqTzibanem) {
    this.retamabälTzibanemRokasinel = retamabäl;
    this.xujalRi();
  }

  tajunumajRetamabälChabäl({
    chabäl,
    retamabäl,
  }: {
    chabäl: string;
    retamabäl: RubanikilEtamabälChabäl;
  }) {
    this.retamabälChabälRokasinel[chabäl] = retamabäl;
    this.xujalRi();
  }

  tajunumajRetamabälTzibanem({
    tzibanem,
    retamabäl,
  }: {
    tzibanem: string;
    retamabäl: RubanikilEtamabälTzibanem;
  }) {
    this.retamabälTzibanemRokasinel[tzibanem] = retamabäl;
    this.xujalRi();
  }

  get konojelChabäl(): string[] {
    return Object.keys(this.retamabälChabäl);
  }

  get konojelTzibanem(): string[] {
    return Object.keys(this.retamabälTzibanem);
  }

  runukChabäl({
    chabäl,
    runukulem,
  }: {
    chabäl: string;
    runukulem?: string;
  }): string | undefined {
    const rnkNchbl = Object.keys(this.retamabälChabäl).find(
      (x) => this.retamabälChabäl[x]["rb'"] === chabäl,
    );
    if (!runukulem || !rnkNchbl) return rnkNchbl;

    runukulem = runukulem.toLowerCase();
    const taqrunuk = this.retamabälChabäl[rnkNchbl].rn;
    if (runukulem === "iso")
      return [taqrunuk.i1, taqrunuk.i2, taqrunuk.i3].find((x) => x);
    return taqrunuk[rkxnkNklm[runukulem] || runukulem];
  }

  rubiChabäl({
    runuk,
    runukulem,
  }: {
    runuk: string;
    runukulem?: string;
  }): string | undefined {
    const runukulem_kokol = runukulem?.toLowerCase();

    let rtmbl: RubanikilEtamabälChabäl | undefined = undefined;
    if (runukulem_kokol === undefined) {
      rtmbl = this.retamabälChabäl[runuk];
    } else if (runukulem_kokol === "iso") {
      rtmbl = Object.values(this.retamabälChabäl).find((x) =>
        [x.rn.i1, x.rn.i2, x.rn.i3].some((x) => x === runuk),
      );
    } else if (Object.keys(rkxnkNklm).includes(runukulem_kokol)) {
      rtmbl = Object.values(this.retamabälChabäl).find(
        (x) => x.rn[rkxnkNklm[runukulem_kokol]] === runuk,
      );
    }
    return rtmbl ? rtmbl["rb'"] : undefined;
  }

  rutzibanemChabäl({ runuk }: { runuk: string }): string | undefined {
    const rtmbl = this.retamabälChabäl[runuk];
    const tzib = rtmbl?.tz;

    if (tzib) return tzib;

    for (const tz in this.konojelTzibanem) {
      const rutzibTzibanem = this.rutzibTzibanem({ runuk: tz });
      if (rutzibTzibanem && runuk.match(new RegExp(rutzibTzibanem, "g"))) {
        return tz;
      }
    }
    return undefined;
  }

  rajilanïkChabäl({ runuk }: { runuk: string }): string | undefined {
    const rtmbl = this.retamabälChabäl[runuk];
    if (rtmbl) return rtmbl.aj;
    const tzib = this.rutzibanemChabäl({ runuk });
    return tzib ? this.rajilanïkTzibanem({ runuk: tzib }) : undefined;
  }

  rubiTzibanem({ runuk }: { runuk: string }): string | undefined {
    const rtmbl = this.retamabälTzibanem[runuk];
    return rtmbl ? rtmbl["rb'"] : undefined;
  }

  runukTzibanem({ tzibanem }: { tzibanem: string }): string | undefined {
    return Object.keys(this.retamabälTzibanem).find(
      (x) => this.retamabälChabäl[x]["rb'"] === tzibanem,
    );
  }

  rucholanemTzibanem({ runuk }: { runuk: string }): string | undefined {
    const rtmbl = this.retamabälTzibanem[runuk];
    return rtmbl?.ch;
  }

  rutzibTzibanem({ runuk }: { runuk: string }): string | undefined {
    const rtmbl = this.retamabälTzibanem[runuk];
    return rtmbl?.tz;
  }

  rajilanïkTzibanem({ runuk }: { runuk: string }): string | undefined {
    const rtmbl = this.retamabälTzibanem[runuk];
    return rtmbl?.aj;
  }

  tatzeqelbej(sm: () => void | Promise<void>): () => void {
    this.événements.on("xujalRi'", sm);
    sm();
    return () => {
      this.événements.off("xujalRi'", sm);
    };
  }

  tatzeqelbejRetamabälChabäl({
    sm,
  }: {
    sm: Suivi<RubanikilKetamabälTaqChabäl>;
  }): () => void {
    return this.tatzeqelbej(() => sm(this.retamabälChabäl));
  }

  tatzeqelbejRetamabälTzibanem({
    sm,
  }: {
    sm: Suivi<RubanikilKetamabälTaqTzibanem>;
  }): () => void {
    return this.tatzeqelbej(() => sm(this.retamabälTzibanem));
  }

  tatzeqelbejKonojelChabäl({ sm }: { sm: Suivi<string[]> }): () => void {
    return this.tatzeqelbej(() => sm(this.konojelChabäl));
  }
  tatzeqelbejKonojelTzibanem({ sm }: { sm: Suivi<string[]> }): () => void {
    return this.tatzeqelbej(() => sm(this.konojelTzibanem));
  }
  tatzeqelbejRunukChabäl({
    sm,
    chabäl,
    runukulem,
  }: {
    chabäl: string;
    runukulem?: string;
    sm: Suivi<string | undefined>;
  }): () => void {
    return this.tatzeqelbej(() => sm(this.runukChabäl({ chabäl, runukulem })));
  }
  tatzeqelbejRubiChabäl({
    sm,
    runuk,
    runukulem,
  }: {
    runuk: string;
    runukulem?: string;
    sm: Suivi<string | undefined>;
  }): () => void {
    return this.tatzeqelbej(() => sm(this.rubiChabäl({ runuk, runukulem })));
  }
  tatzeqelbejRutzibanemChabäl({
    sm,
    runuk,
  }: {
    runuk: string;
    sm: Suivi<string | undefined>;
  }): () => void {
    return this.tatzeqelbej(() => sm(this.rutzibanemChabäl({ runuk })));
  }
  tatzeqelbejRajilanïkChabäl({
    sm,
    runuk,
  }: {
    runuk: string;
    sm: Suivi<string | undefined>;
  }): () => void {
    return this.tatzeqelbej(() => sm(this.rajilanïkChabäl({ runuk })));
  }
  tatzeqelbejRubiTzibanem({
    sm,
    runuk,
  }: {
    runuk: string;
    sm: Suivi<string | undefined>;
  }): () => void {
    return this.tatzeqelbej(() => sm(this.rubiTzibanem({ runuk })));
  }
  tatzeqelbejRunukTzibanem({
    sm,
    tzibanem,
  }: {
    tzibanem: string;
    sm: Suivi<string | undefined>;
  }): () => void {
    return this.tatzeqelbej(() => sm(this.runukTzibanem({ tzibanem })));
  }
  tatzeqelbejRucholanemTzibanem({
    sm,
    runuk,
  }: {
    runuk: string;
    sm: Suivi<string | undefined>;
  }): () => void {
    return this.tatzeqelbej(() => sm(this.rucholanemTzibanem({ runuk })));
  }
  tatzeqelbejRajilanïkTzibanem({
    sm,
    runuk,
  }: {
    runuk: string;
    sm: Suivi<string | undefined>;
  }): () => void {
    return this.tatzeqelbej(() => sm(this.rajilanïkTzibanem({ runuk })));
  }
}

const rkxnkNklm: { [rnk: string]: string } = {
  glottologue: "gl",
  iso1: "i1",
  iso2: "i2",
  iso3: "i3",
};
