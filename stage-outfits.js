function stageOutfits({ T, stamp, oval, rim, stick, block, rod, point, sides, coat, outfit }) {
  const { PI, sin, cos } = Math;
  const white = 0xfffdf3, gold = 0xffbc27, lemon = 0xffee86, navy = 0x172043;
  const pink = 0xff2879, cyan = 0x39f1f2, cherry = 0xe11938, wine = 0x941331;

  // Rock star: a swept fan of quills, mirrored shades and a studded biker jacket.
  {
    const n = outfit(1, true);
    const leather = 0x28213e, purple = 0x7734cc;
    coat(n, leather, -.055);
    rim(n, purple, -.055, .009, .716, .71, .038);
    oval(n, purple, 0, .629, -.055, .145, .122, .389, .114);
    const quills = [pink, 0xff5634, gold, 0xc5f62a, cyan, 0x3976fc, 0xb245ff];
    for (let j = 0; j < quills.length; j++) {
      const angle = (j - 2.5) * .286;
      const h = .258 - .012 * Math.abs(j - 2);
      stamp(n, point, quills[j], 0, .038 + .83 * cos(angle), -.089 + .83 * sin(angle),
        .143, h * 2, .168, angle);
    }
    stick(n, gold, .028, -.16, .303, -.812, .16, .303, -.812);
    for (const s of sides) {
      const turn = -.45 * s;
      stick(n, purple, .033, .547 * s, .327, -.64, .68 * s, .2, .012);
      oval(n, pink, .349 * s, .286, -.739, .274, .196, .069, .19, turn, .12 * s);
      oval(n, 0x181235, .373 * s, .297, -.787, .246, .167, .043, .19, turn, .12 * s);
      oval(n, cyan, .383 * s, .356, -.824, .123, .024, .012, .19, turn, -.66);
      oval(n, 0x667bff, .383 * s + .081, .337, -.824 + .038 * s, .063, .014, .01, .19, turn, -.66);
      oval(n, purple, .291 * s, -.237, -.584, .11, .245, .042, -.49, turn, -.47 * s);
      for (let j = 0; j < 3; j++) {
        oval(n, gold, s * (.384 - .082 * j), -.124 - .101 * j, -.619, .032, .033, .03);
      }
      const wing = n.wings[s > 0 ? 1 : 0];
      oval(wing, leather, s * .137, -.049, .135, .21, .265, .325, .21);
      for (let j = -1; j <= 1; j++) {
        stick(wing, gold, .061, s * .314, .014, .127 + .14 * j,
          s * .441, .084, .127 + .178 * j, point);
      }
    }
    stick(n, gold, .017, 0, -.294, -.641, 0, -.548, -.448);
    stamp(n, block, lemon, 0, -.34, -.631, .063, .088, .024, -.55);
  }

  // Space suit: tip the whole dome back to expose the face under the visor seal.
  {
    const n = outfit(2, true);
    const blue = 0x2857b6, orange = 0xff6b1e, ice = 0xc4e6ff;
    const tilt = .7, radius = .779, cy = .147;
    coat(n, ice, -.133);
    rim(n, navy, -.135, .022, .721, .707, .049);
    rim(n, cyan, -.108, .022, .727, .71, .019);
    const dome = new T.SphereGeometry(1, 28, 12, 0, 2 * PI, 0, PI / 2);
    stamp(n, dome, white, 0, cy, 0, radius, radius, radius, tilt);
    // A narrow slice across the pole keeps the racing stripe the same width over the crown.
    for (const [width, color, r] of [[.195, blue, .784], [.117, orange, .789]]) {
      const stripe = new T.SphereGeometry(r, 24, 3, PI / 2, PI, PI / 2 - width, 2 * width);
      stamp(n, stripe, color, 0, cy, 0, 1, 1, 1, tilt, 0, PI / 2);
    }
    const seal = new T.TorusGeometry(radius, .058, 8, 32);
    const light = new T.TorusGeometry(radius + .043, .019, 6, 32);
    stamp(n, seal, navy, 0, cy, 0, 1, 1, 1, PI / 2 + tilt);
    stamp(n, light, cyan, 0, cy + .033 * cos(tilt), .033 * sin(tilt), 1, 1, 1, PI / 2 + tilt);
    for (const s of sides) {
      stick(n, blue, .217, .674 * s, .299, -.05, .818 * s, .299, -.05);
      stick(n, white, .169, .811 * s, .299, -.05, .856 * s, .299, -.05);
      stick(n, orange, .102, .85 * s, .299, -.05, .875 * s, .299, -.05);
      oval(n, lemon, .875 * s, .299, -.05, .014, .055, .055);
      const wing = n.wings[s > 0 ? 1 : 0];
      oval(wing, blue, .135 * s, -.061, .166, .213, .273, .34, .23);
      oval(wing, white, .164 * s, -.056, .126, .206, .26, .299, .23);
      oval(wing, orange, .36 * s, -.023, .115, .027, .103, .107);
    }
    stick(n, navy, .024, .763, .432, -.04, .824, .853, .011);
    oval(n, orange, .824, .853, .011, .073, .073, .073);
    oval(n, lemon, .844, .881, -.041, .024, .024, .022);
    stamp(n, block, blue, 0, -.366, -.57, .44, .24, .091, -.64);
    stamp(n, block, navy, 0, -.378, -.619, .363, .145, .032, -.64);
    stamp(n, block, cyan, -.063, -.39, -.637, .172, .067, .016, -.64);
    oval(n, orange, .101, -.39, -.639, .039, .039, .024, -.64);
  }

  // Evening dress: a flared silk hat and matching satin lapels.
  {
    const n = outfit(3, true);
    const black = 0x15142b, satin = 0x3e4264;
    coat(n, black, -.073);
    rim(n, satin, -.074, .012, .718, .708, .028);
    const brim = new T.CylinderGeometry(1, 1, 1, 32);
    const crown = new T.CylinderGeometry(.432, .366, .448, 28);
    stamp(n, brim, black, 0, .622, -.111, .592, .069, .529);
    rim(n, satin, .646, -.111, .583, .52, .013);
    stamp(n, crown, black, 0, .873, -.111, 1, 1, .94);
    rim(n, satin, 1.093, -.111, .429, .404, .015);
    stamp(n, brim, cherry, 0, .721, -.111, .394, .123, .372);
    rim(n, gold, .782, -.111, .392, .37, .012);
    stamp(n, block, gold, .212, .717, -.432, .101, .102, .032, 0, -.54, PI / 4);
    oval(n, white, 0, -.312, -.555, .264, .288, .093, -.57);
    for (const s of sides) {
      oval(n, satin, .227 * s, -.272, -.589, .094, .258, .046, -.56, -.35 * s, -.51 * s);
      oval(n, white, .174 * s, -.153, -.67, .123, .081, .035, -.28, -.29 * s, .52 * s);
      oval(n, wine, .128 * s, -.241, -.726, .142, .102, .064, 0, -.27 * s, .23 * s);
      oval(n, cherry, .138 * s, -.228, -.752, .129, .091, .06, 0, -.27 * s, .23 * s);
      const wing = n.wings[s > 0 ? 1 : 0];
      oval(wing, black, .137 * s, -.073, .19, .209, .272, .374, .21);
      oval(wing, satin, .322 * s, -.135, .268, .028, .09, .081);
      oval(wing, gold, .347 * s, -.135, .268, .021, .035, .035);
    }
    oval(n, 0xff454a, 0, -.232, -.793, .079, .076, .063);
    oval(n, black, 0, -.374, -.632, .032, .032, .02, -.6);
    oval(n, black, 0, -.459, -.564, .029, .029, .02, -.76);
  }

  // Prizefighter: a knotted sweatband, championship belt and wing-mounted gloves.
  {
    const n = outfit(4);
    const royal = 0x2248dd, scarlet = 0xff2735;
    coat(n, royal, -.197);
    rim(n, white, -.212, .036, .707, .697, .055);
    rim(n, cherry, -.25, .043, .703, .69, .022);
    oval(n, gold, 0, -.257, -.685, .162, .112, .056, -.36);
    oval(n, lemon, 0, -.268, -.728, .112, .079, .025, -.36);
    stamp(n, block, cherry, 0, -.277, -.752, .071, .071, .017, -.36, 0, PI / 4);
    const band = new T.SphereGeometry(1, 28, 4, 0, 2 * PI, .51, .282);
    const stripe = new T.SphereGeometry(1, 28, 1, 0, 2 * PI, .62, .055);
    stamp(n, band, cherry, 0, 0, -.094, .691, .741, .712);
    stamp(n, stripe, white, 0, 0, -.094, .697, .747, .718);
    oval(n, wine, 0, .564, .361, .109, .087, .095);
    for (const s of sides) {
      oval(n, scarlet, .139 * s, .478, .462, .077, .071, .195, .46, .89 * s);
      const wing = n.wings[s > 0 ? 1 : 0];
      stamp(wing, rod, wine, .347 * s, -.152, .166, .19, .178, .19, PI / 2, -.31 * s);
      stamp(wing, rod, white, .356 * s, -.152, .139, .197, .097, .197, PI / 2, -.31 * s);
      oval(wing, cherry, .409 * s, -.137, -.037, .244, .245, .236);
      oval(wing, scarlet, .424 * s, -.089, -.108, .246, .233, .219);
      oval(wing, wine, .252 * s, -.195, -.182, .106, .133, .117, -.32);
      oval(wing, scarlet, .248 * s, -.166, -.194, .103, .12, .118, -.32);
      oval(wing, 0xff8b77, .509 * s, .044, -.264, .074, .033, .022, .68, -.42 * s, -.25 * s);
    }
  }
}
