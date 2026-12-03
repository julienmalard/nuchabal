import { expect } from "aegir/chai";
import { relesaxïk, Nuchabäl } from "../ruxeel/index.ts";
import type { RubanikilEtamabälChabäl } from "../ruxeel/rubanikil.ts";

describe("Retalil etamab'äl ch'ab'äl", (): void => {
  let nuchabäl: Nuchabäl;
  before(() => {
    nuchabäl = new Nuchabäl();
  });

  it("Relesaxïk", () => {
    expect(typeof relesaxïk).to.equal("string");
  });

  it("Man npet ta jun runuk' ka'i' b'i'aj", (): void => {
    const konojelKinuk: Set<string> = new Set(
      Object.keys(nuchabäl.retamabälChabäl),
    );
    expect([...konojelKinuk].length).to.equal(nuchabäl.konojelChabäl.length);
  });
  it("Man npet ta jun rub'i' chab'äl ka'i' b'i'aj", (): void => {
    const konojelKibi = nuchabäl.konojelChabäl.map((x) =>
      nuchabäl.rubiChabäl({ runuk: x }),
    );
    expect([...new Set(konojelKibi)].length).to.equal(konojelKibi.length);
  });
  it("Konojel k'o kinuk'", (): void => {
    const choltzijKinuk = nuchabäl.konojelChabäl
      .map(
        (x) => nuchabäl.retamabälChabäl[x as keyof RubanikilEtamabälChabäl].rn,
      )
      .filter((x) => x);
    expect(choltzijKinuk.length).to.equal(nuchabäl.konojelChabäl.length);
  });
});

describe("Rukanoxïk runuk' ch'ab'äl", (): void => {
  let nuchabäl: Nuchabäl;
  before(() => {
    nuchabäl = new Nuchabäl();
  });

  it("runuk' rixin runuk'ulem nuch'ab'äl", (): void => {
    const rnk = nuchabäl.runukChabäl({ chabäl: "Kaqchikel" });
    expect(rnk).to.equal("kaq");
  });
  it("runuk' rixin Glottologue", (): void => {
    const rnk = nuchabäl.runukChabäl({
      chabäl: "Kaqchikel",
      runukulem: "glottologue",
    });
    expect(rnk).to.equal("kaqc1270");
  });
  it("runuk' rixin ISO toq xaxe k'o ISO3", (): void => {
    const rnk = nuchabäl.runukChabäl({ chabäl: "Kaqchikel", runukulem: "ISO" });
    expect(rnk).to.equal("cak");
  });
  it("runuk' rixin ISO toq e k'iy runuk' ISO", (): void => {
    const rnk = nuchabäl.runukChabäl({ chabäl: "français", runukulem: "ISO" });
    expect(rnk).to.equal("fr");
  });
  it("runuk' rixin ISO3", (): void => {
    const rnk = nuchabäl.runukChabäl({ chabäl: "français", runukulem: "ISO3" });
    expect(rnk).to.equal("fra");
  });
  it("runuk' rixin ISO1 toq majun ta", (): void => {
    const rnk = nuchabäl.runukChabäl({
      chabäl: "Kaqchikel",
      runukulem: "ISO1",
    });
    expect(rnk).to.equal(undefined);
  });
});

describe("Rukanoxïk rub'i' ch'ab'äl", (): void => {
  let nuchabäl: Nuchabäl;
  before(() => {
    nuchabäl = new Nuchabäl();
  });

  it("nuch'ab'äl", (): void => {
    const rbi = nuchabäl.rubiChabäl({ runuk: "kaq" });
    expect(rbi).to.equal("Kaqchikel");
  });
  it("Glottologue", (): void => {
    const rbi = nuchabäl.rubiChabäl({
      runuk: "kaqc1270",
      runukulem: "glottologue",
    });
    expect(rbi).to.equal("Kaqchikel");
  });
  it("ISO", (): void => {
    const rbi = nuchabäl.rubiChabäl({ runuk: "cak", runukulem: "ISO" });
    expect(rbi).to.equal("Kaqchikel");
  });
  it("ISO1", (): void => {
    const rbi = nuchabäl.rubiChabäl({ runuk: "fr", runukulem: "ISO1" });
    expect(rbi).to.equal("français");
  });
  it("ISO1 toq e k'iy", (): void => {
    const rbi = nuchabäl.rubiChabäl({ runuk: "fr", runukulem: "ISO" });
    expect(rbi).to.equal("français");
  });
  it("ISO3 toq e k'iy", (): void => {
    const rbi = nuchabäl.rubiChabäl({ runuk: "fra", runukulem: "ISO" });
    expect(rbi).to.equal("français");
  });
});

describe("Rukanoxïk rutz'ib'anem ch'ab'äl", (): void => {
  let nuchabäl: Nuchabäl;
  before(() => {
    nuchabäl = new Nuchabäl();
  });

  it("Kaqchikel", (): void => {
    const rtzb = nuchabäl.rutzibanemChabäl({ runuk: "kaq" });
    expect(rtzb).to.equal("ltn");
  });
  it("தமிழ்", (): void => {
    const rtzb = nuchabäl.rutzibanemChabäl({ runuk: "த" });
    expect(rtzb).to.equal("த");
  });
});

describe("Rukanoxïk rajilanïk ch'ab'äl", (): void => {
  let nuchabäl: Nuchabäl;
  before(() => {
    nuchabäl = new Nuchabäl();
  });

  it("Kaqchikel", (): void => {
    const rjln = nuchabäl.rajilanïkChabäl({ runuk: "kaq" });
    expect(rjln).to.equal("Mayab'");
  });
  it("தமிழ்", (): void => {
    const rjln = nuchabäl.rajilanïkChabäl({ runuk: "த" });
    expect(rjln).to.equal("தமிழ்");
  });
});

describe("Kitz'b'anem ch'ab'äl", (): void => {
  let nuchabäl: Nuchabäl;
  before(() => {
    nuchabäl = new Nuchabäl();
  });

  it("E k'o konojel taq tz'ib'anem", (): void => {
    const kinuk_tzib = [...Object.keys(nuchabäl.retamabälTzibanem)];
    const kitzib_chabal = [
      ...new Set(
        Object.keys(nuchabäl.retamabälChabäl)
          .map((x) => nuchabäl.runukChabäl({ chabäl: x }))
          .filter((x) => x),
      ),
    ];
    expect(
      kitzib_chabal
        .map((x) => (x ? kinuk_tzib.includes(x) : false))
        .every((x) => x),
    ).to.equal(true);
  });
  it("Kitzib' kichin tz'ib'anem", function () {
    const kinuk_tzib = [...Object.keys(nuchabäl.retamabälTzibanem)];
    for (const runuk of kinuk_tzib) {
      const x = nuchabäl.rutzibTzibanem({ runuk });
      if (!x) continue;
      const rutzib = new RegExp(x, "g");
      const rubi = nuchabäl.rubiTzibanem({ runuk });

      expect(rubi?.match(rutzib)?.join("")).to.equal(rubi);
    }
  });
  it("Rub'i' tz'ib'anem", (): void => {
    const rubi = nuchabäl.rubiTzibanem({ runuk: "த" });
    expect(rubi).to.equal("தமிழ்");
  });
  it("Rucholanem tz'ib'anem", (): void => {
    const rubi = nuchabäl.rucholanemTzibanem({ runuk: "த" });
    expect(rubi).to.equal("→↓");
  });
  it("Rajilanik tz'ib'anem", (): void => {
    const rubi = nuchabäl.rajilanïkTzibanem({ runuk: "த" });
    expect(rubi).to.equal("தமிழ்");
  });
});

describe("Rujunumaxïk retamab'äl", function () {
  let nuchabäl: Nuchabäl;

  before(() => {
    nuchabäl = new Nuchabäl();
  });

  it("rujunumaxïk retamab'äl ch'ab'äl", async () => {
    let rajilanïk;

    nuchabäl.tatzeqelbejRajilanïkChabäl({
      runuk: "jun runuk ch'ab'äl",
      sm: (r) => {
        rajilanïk = r;
      },
    });

    nuchabäl.tajunumajRetamabälChabäl({
      chabäl: "jun runuk ch'ab'äl",
      retamabäl: {
        "rb'": "rub'i",
        rn: {},
        aj: "jun rajilanïk",
      },
    });

    expect(rajilanïk).to.equal("jun rajilanïk");
  });

  it("rujunumaxïk retamab'äl taq ch'ab'äl", async () => {
    let rajilanïk;

    nuchabäl.tatzeqelbejRajilanïkChabäl({
      runuk: "jun runuk ch'ab'äl",
      sm: (r) => {
        rajilanïk = r;
      },
    });

    nuchabäl.tajunumajKetamabälTaqChabäl({
      "jun runuk ch'ab'äl": {
        "rb'": "rub'i",
        rn: {},
        aj: "jun chïk rajilanïk",
      },
    });

    expect(rajilanïk).to.equal("jun chïk rajilanïk");
  });

  it("rujunumaxïk retamab'äl tz'ib'anem", () => {
    let rajilanïk;

    nuchabäl.tatzeqelbejRajilanïkTzibanem({
      runuk: "jun runuk tz'ib'anem",
      sm: (r) => {
        rajilanïk = r;
      },
    });

    nuchabäl.tajunumajRetamabälTzibanem({
      tzibanem: "jun runuk tz'ib'anem",
      retamabäl: {
        "rb'": "rub'i",
        aj: "jun rajilanïk",
        tz: "[A-Za-z]",
        ch: "→↓",
      },
    });

    expect(rajilanïk).to.equal("jun rajilanïk");
  });

  it("rujunumaxïk retamab'äl taq tz'ib'anem", () => {
    let rajilanïk;

    nuchabäl.tatzeqelbejRajilanïkTzibanem({
      runuk: "jun runuk tz'ib'anem",
      sm: (r) => {
        rajilanïk = r;
      },
    });

    nuchabäl.tajunumajKetamabälTaqTzibanem({
      "jun runuk tz'ib'anem": {
        "rb'": "rub'i",
        aj: "jun chïk rajilanïk",
        tz: "[A-Za-z]",
        ch: "→↓",
      },
    });

    expect(rajilanïk).to.equal("jun chïk rajilanïk");
  });
});
