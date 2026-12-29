function farmOutfits({ T, stamp, oval, rim, stick, block, rod, point, sides, coat, outfit }) {
  const { PI, sin, cos, sqrt } = Math;
  const ivory = 0xfff9e5, gold = 0xffbd31, cherry = 0xe62740;

  // Rows run up the garment, columns around it. Share the seam on closed rings.
  function surface(n, color, rows, columns, closed, vertex) {
    const positions = [], indices = [];
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < columns; i++) {
        positions.push(...vertex(j, i));
        if (!j || (!closed && i === columns - 1)) continue;
        const a = (j - 1) * columns + i, b = i === columns - 1 ? a - i : a + 1;
        indices.push(a, b, a + columns, b, b + columns, a + columns);
      }
    }
    const shape = new T.BufferGeometry();
    shape.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
    shape.setIndex(indices);
    shape.computeVertexNormals();
    stamp(n, shape, color, 0, 0, 0, 1, 1, 1);
  }

  function bands(n, color, profile, folds = 0) {
    const count = folds ? 48 : 28;
    surface(n, color, profile.length, count, true, (j, i) => {
      const [y, w, d, z, flare = 0] = profile[j];
      const a = i * 2 * PI / count, wave = flare * cos(folds * a);
      return [(w + wave) * sin(a), y - wave * .55, z + (d + wave) * cos(a)];
    });
  }

  function suspenders(n, color, trim) {
    for (const s of sides) {
      function strap(tint, width, lift) {
        surface(n, tint, 19, 3, false, (j, i) => {
          const t = j * PI / 18, a = s * (PI / 2 - 1.11 * cos(t)) + (i - 1) * width;
          const y = -.218 + .502 * sin(t), h = y / .716, r = sqrt(1 - h * h);
          return [(.706 * r * (1 - .105 * h) + lift) * sin(a), y,
            (.697 * r * (1 - .06 * h) + lift) * cos(a) - .1185 * h];
        });
      }
      strap(trim, .111, .038);
      strap(color, .079, .046);
      for (const end of sides) {
        const angle = s * (end > 0 ? .47 : PI - .47);
        oval(n, trim, .341 * s, -.158, .026 + end * .656, .079, .079, .035, 0, angle);
        oval(n, gold, .353 * s, -.158, .026 + end * .678, .055, .055, .033, 0, angle);
      }
    }
  }

  {
    const n = outfit(5, true), denim = 0x2674be, straw = 0xffcf55;
    coat(n, denim, -.178);
    rim(n, 0x174c93, -.18, .03, .723, .704, .032);
    suspenders(n, denim, 0x143c78);
    // A red neckerchief tied just to one side of the bill.
    rim(n, cherry, -.107, .02, .727, .704, .047);
    for (const s of sides) {
      oval(n, s < 0 ? 0xaf1734 : cherry, .23 + .067 * s, -.263, -.671,
        .065, .164, .042, -.34, -.28, .45 * s);
    }
    oval(n, 0xff4744, .229, -.137, -.695, .102, .083, .081);
    // The upturned edge shows the darker underside of the woven brim.
    bands(n, 0xc57721, [[.55, .41, .4, -.092], [.543, .72, .68, -.092], [.599, .883, .81, -.092]]);
    bands(n, straw, [[.599, .883, .81, -.092], [.604, .714, .682, -.092],
      [.633, .493, .47, -.092], [.863, .432, .409, -.092], [.937, .378, .348, -.092],
      [.968, .293, .273, -.092], [.968, 0, 0, -.092]]);
    rim(n, 0xffe78c, .6, -.092, .877, .808, .024);
    rim(n, 0xe8982a, .608, -.092, .69, .651, .011);
    bands(n, 0xb93422, [[.625, .504, .48, -.092], [.743, .478, .452, -.092]]);
    rim(n, 0xff6332, .745, -.092, .475, .45, .014);
    // Wheat tucked through the ribbon, visible above the brim from both sides.
    stick(n, 0xa16c18, .016, -.46, .67, .043, -.601, 1.027, .053);
    for (let i = 0; i < 3; i++) {
      for (const s of sides) {
        oval(n, i % 2 ? gold : 0xffe680, -.524 - .028 * i + .044 * s, .805 + .079 * i,
          .053, .037, .078, .041, 0, 0, .33 - .69 * s);
      }
    }
    oval(n, straw, -.606, 1.034, .055, .039, .078, .04, 0, 0, .37);
  }

  {
    const n = outfit(6, true), rose = 0xf43784, candy = 0xff85b6, plum = 0xb71e67;
    coat(n, rose, -.095);
    // Scalloped petticoat, two flounces and a narrow satin waistband.
    bands(n, ivory, [[-.552, .535, .542, .065], [-.578, .855, .83, .065, .051],
      [-.481, .823, .799, .063, .04]], 12);
    bands(n, rose, [[-.512, .876, .852, .061, .052], [-.412, .863, .833, .056, .044],
      [-.199, .717, .704, .034]], 12);
    bands(n, candy, [[-.366, .856, .824, .05, .042], [-.289, .816, .8, .046, .034],
      [-.157, .729, .715, .026]], 12);
    bands(n, plum, [[-.212, .741, .726, .035], [-.104, .744, .722, .017]]);
    rim(n, gold, -.11, .017, .747, .722, .018);
    rim(n, 0xffdda2, -.207, .034, .748, .733, .017);
    function bow(y, z, size) {
      for (const s of sides) {
        oval(n, plum, s * .179 * size, y + .032 * size, z, .175 * size, .157 * size, .092 * size, 0, 0, s * .24);
        oval(n, rose, s * .19 * size, y + .055 * size, z, .174 * size, .145 * size, .105 * size, 0, 0, s * .24);
        oval(n, candy, s * .211 * size, y + .139 * size, z, .094 * size, .038 * size, .082 * size, 0, 0, s * .28);
      }
      oval(n, gold, 0, y, z, .112 * size, .121 * size, .128 * size);
      oval(n, ivory, 0, y, z, .083 * size, .088 * size, .15 * size);
    }
    bow(.834, -.175, 1.24);
    for (const s of sides) {
      oval(n, rose, s * .136, -.341, .918, .096, .23, .051, 0, 0, s * .56);
      oval(n, ivory, s * .268, -.153, -.681, .051, .051, .045);
      oval(n, ivory, s * .378, -.154, -.625, .042, .042, .04);
    }
    bow(-.178, .929, 1.09);
  }

  {
    const n = outfit(7), navy = 0x242453, teal = 0x00bbbe;
    coat(n, navy, -.136);
    rim(n, teal, -.16, .027, .72, .702, .052);
    rim(n, ivory, -.201, .032, .721, .704, .014);
    suspenders(n, 0x653ec5, ivory);
    // Striped terry headband and matching knot behind the comb.
    bands(n, teal, [[.516, .487, .493, -.086], [.59, .409, .416, -.098], [.644, .331, .335, -.107]]);
    rim(n, navy, .519, -.086, .477, .483, .022);
    rim(n, ivory, .579, -.096, .42, .428, .02);
    for (const s of sides) {
      oval(n, teal, .31 + .112 * s, .532, .355, .075, .191, .05, -.46, 0, s * .94);
    }
    oval(n, navy, .295, .581, .261, .097, .089, .085);
    // Great circles and two bowed side seams wrap the moving ball.
    const wing = n.wings[0], rubber = 0x462031;
    oval(wing, 0xff7018, -.397, -.168, -.039, .254, .254, .254);
    const seam = new T.TorusGeometry(.254, .011, 5, 24);
    stamp(wing, seam, rubber, -.397, -.168, -.039, 1, 1, 1, .25, PI / 2, .15);
    stamp(wing, seam, rubber, -.397, -.168, -.039, 1, 1, 1, PI / 2 + .25, 0, 0);
    for (const s of sides) {
      stamp(wing, seam, rubber, -.397 + s * .16, -.168, -.039, .775, .775, 1, 0, PI / 2, 0);
    }
  }

  {
    const n = outfit(8, true), shell = 0xfaffff, edge = 0x71cede, spot = 0x48bac9;
    // Each broken edge has a narrow bevel leading back into the feathers.
    for (const cap of [false, true]) {
      const count = 28;
      function crack(i) {
        const a = 2 * PI * i / count;
        return (cap ? .542 : -.22) + (i % 2 ? .165 + .046 * sin(5 * a) : .023 * cos(6 * a));
      }
      function ring(i, y, inset) {
        const a = 2 * PI * i / count;
        const r = cap ? .562 * sqrt(1 - ((y - .45) / .49) ** 2) : .787 * sqrt(1 - (y / .77) ** 2);
        return [(r - inset) * sin(a), y, (r - inset) * cos(a) - .16 * y];
      }
      const levels = cap ? [null, .779, .845, .9, .93, .94] : [-.77, -.742, -.674, -.56, -.418, -.275, null];
      surface(n, shell, levels.length, count, true, (j, i) => ring(i, levels[j] ?? crack(i), 0));
      surface(n, edge, 3, count, true, (j, i) => {
        const k = cap ? 2 - j : j;
        return ring(i, crack(i) + (cap ? -1 : 1) * [0, .032, .018][k], [0, .009, .164][k]);
      });
    }
    for (const s of sides) {
      for (const end of sides) {
        oval(n, spot, s * .312, -.336, .054 + end * .635, .096, .078, .022, end * .51, end * s * .46);
        oval(n, 0x96e4db, s * .138, -.485, .078 + end * .596, .051, .054, .016, end * .69, end * s * .23);
        oval(n, spot, s * .243, .773, -.124 + end * .343, .07, .052, .018, -end * .91, end * s * .6);
      }
    }
    stick(n, 0x429f34, .027, 0, .919, -.145, .028, 1.045, -.131);
    oval(n, 0x79cf32, -.105, 1.041, -.13, .148, .062, .073, 0, 0, -.34);
    oval(n, 0x40b848, .128, 1.032, -.12, .134, .062, .075, 0, 0, .39);
  }
}
