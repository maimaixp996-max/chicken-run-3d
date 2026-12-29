function createCast() {
  const T = THREE, { PI, sin, cos, max, min, abs } = Math;
  const chicken = new T.Group(), farmer = new T.Group();
  const paint = new T.MeshLambertMaterial({ vertexColors: true });
  const glow = new T.MeshBasicMaterial({ vertexColors: true });

  // Bake all the details on each moving part into a single indexed mesh.
  const batches = new Map(), colors = new Map();
  const matrix = new T.Matrix4(), normalMatrix = new T.Matrix3();
  const v = new T.Vector3(), size = new T.Vector3(), dir = new T.Vector3();
  const up = new T.Vector3(0, 1, 0), rotation = new T.Quaternion(), euler = new T.Euler();
  const round = new T.SphereGeometry(1, 16, 12), small = new T.SphereGeometry(1, 10, 7);
  const smooth = new T.SphereGeometry(1, 28, 20);
  const rod = new T.CylinderGeometry(1, 1, 1, 12);
  const point = new T.ConeGeometry(1, 1, 10);
  const hoop = new T.TorusGeometry(1, 1, 6, 24);
  const block = new T.BoxGeometry();

  function joint(parent, x = 0, y = 0, z = 0) {
    const node = new T.Group();
    node.position.set(x, y, z);
    parent.add(node);
    return node;
  }

  function stamp(node, geometry, tint, x, y, z, w, h, d, ax = 0, ay = 0, az = 0) {
    let batch = batches.get(node);
    if (!batch) {
      batch = { positions: [], normals: [], rgb: [], indices: [] };
      batches.set(node, batch);
    }
    let color = colors.get(tint);
    if (!color) colors.set(tint, color = new T.Color(tint));
    const { positions, normals, rgb, indices } = batch;
    const { position, normal } = geometry.attributes;
    const base = positions.length / 3;
    if (ax !== null) rotation.setFromEuler(euler.set(ax, ay, az));
    matrix.compose(v.set(x, y, z), rotation, size.set(w, h, d));
    normalMatrix.getNormalMatrix(matrix);
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i).applyMatrix4(matrix);
      positions.push(v.x, v.y, v.z);
      v.fromBufferAttribute(normal, i).applyNormalMatrix(normalMatrix);
      normals.push(v.x, v.y, v.z);
      rgb.push(color.r, color.g, color.b);
    }
    for (const index of geometry.index.array) indices.push(base + index);
  }

  function oval(node, tint, x, y, z, w, h, d, ax, ay, az) {
    const shape = max(w, h, d) > .46 ? smooth : max(w, h, d) > .135 ? round : small;
    stamp(node, shape, tint, x, y, z, w, h, d, ax, ay, az);
  }

  function stick(node, tint, r, x, y, z, X, Y, Z, shape = rod) {
    dir.set(X - x, Y - y, Z - z);
    const length = dir.length();
    rotation.setFromUnitVectors(up, dir.multiplyScalar(1 / length));
    stamp(node, shape, tint, (x + X) / 2, (y + Y) / 2, (z + Z) / 2, r, length, r, null);
  }

  // Horizontal elliptical piping, with a circular cross section.
  function rim(node, tint, y, z, w, d, r) {
    const { position, normal } = hoop.attributes;
    for (let i = 0; i < position.count; i++) {
      const theta = i % 25 * PI / 12;
      position.setXYZ(i, w * cos(theta) + r * normal.getX(i),
        d * sin(theta) + r * normal.getY(i), r * normal.getZ(i));
    }
    stamp(node, hoop, tint, 0, y, z, 1, 1, 1, PI / 2);
  }

  const cream = 0xfff6d8, white = 0xfffdf4, down = 0xffdc93, red = 0xe7272c;
  const orange = 0xff8b16, mango = 0xffb625, ink = 0x361c27;
  const sides = [-1, 1];
  const tumble = joint(chicken, 0, 1), bird = joint(tumble);
  const comb = joint(bird, 0, .644, -.177), bill = joint(bird, 0, .042, -.672);
  const eyes = joint(bird, 0, .245), tail = joint(bird, 0, -.033, .505);
  const wings = [], legs = [], feet = [], flames = [];

  // Broad at the hips, with the forehead and breast carried slightly forward.
  const egg = smooth.clone(), vertices = egg.attributes.position;
  for (let i = 0; i < vertices.count; i++) {
    const y = vertices.getY(i);
    vertices.setXYZ(i, vertices.getX(i) * (1 - .105 * y), y,
      vertices.getZ(i) * (1 - .06 * y) - .17 * y);
  }
  egg.computeVertexNormals();
  stamp(bird, egg, cream, 0, 0, 0, .706, .716, .697);
  oval(comb, 0xc71727, 0, .046, .034, .128, .096, .252);
  oval(comb, red, .063, .152, -.119, .127, .176, .125, -.27, 0, -.32);
  oval(comb, 0xfa352a, -.069, .124, .051, .12, .159, .134, .34, 0, .39);
  oval(comb, red, .021, .081, .206, .115, .123, .137, .6);
  oval(comb, 0xff7460, .101, .238, -.239, .044, .025, .012, -.26, 0, -.36);
  oval(bill, 0xc01428, .045, -.226, .07, .078, .127, .073, -.43, 0, .34);
  oval(bill, red, -.049, -.207, .049, .085, .121, .076, -.4, 0, -.25);
  oval(bill, orange, 0, -.092, -.096, .172, .071, .166, -.05);
  oval(bill, 0x8d3620, 0, -.046, -.12, .194, .035, .182);
  oval(bill, mango, 0, .012, -.112, .205, .094, .208, -.115);
  oval(bill, 0xffdc66, -.047, .07, -.22, .065, .019, .042, -.35);

  for (const s of sides) {
    oval(bill, 0xbc5716, s * .088, .074, -.153, .018, .012, .03, -.17, 0, -s * .35);
    const angle = -s * .47;
    oval(eyes, 0xf4c17a, s * .313, 0, -.577, .188, .224, .094, .31, angle);
    oval(eyes, white, s * .32, .008, -.591, .179, .217, .106, .31, angle);
    oval(eyes, ink, s * .333, .008, -.668, .119, .166, .066, .17, angle);
    oval(eyes, 0x231727, s * .336, .031, -.683, .103, .132, .062, .17, angle);
    oval(eyes, 0xffffff, s * .335 + .028, .095, -.737 + s * .011, .042, .049, .02, .19, angle);
    oval(eyes, white, s * .348 - .025, -.042, -.728 - s * .009, .017, .018, .012);
    oval(bird, 0x713426, s * .294, .48, -.484, .096, .031, .032, .26, angle, s * .27);
    oval(bird, 0xff9980, s * .498, .018, -.484, .141, .082, .032, .055, -s * .79, s * .09);
    for (let i = 0; i < 3; i++) {
      oval(bird, 0xffc3a3, s * (.476 + i * .038), .03, -.553 + i * .038, .014, .024, .012, 0, 0, -.35);
    }
    // Layered flight feathers share a shoulder pivot; the wings lift clear of the feet.
    const wing = joint(bird, s * .563, .015, -.134);
    wings.push(wing);
    oval(wing, down, s * .093, -.099, .24, .183, .254, .404, .23);
    oval(wing, cream, s * .119, -.067, .197, .19, .255, .36, .21);
    for (let j = 0; j < 3; j++) {
      oval(wing, j === 2 ? cream : white, s * (.137 - .02 * j), .034 - j * .116,
        .395 - .023 * j, .134, .105, .276 - .03 * j, .29 - j * .16, -.19 * s);
    }
    oval(wing, white, s * .259, -.018, .139, .053, .1, .155, .26);
    oval(tail, down, s * .151, .14, .225, .131, .149, .277, -.58, s * .5);
    oval(tail, cream, s * .17, .161, .234, .127, .137, .281, -.58, s * .53);
    oval(tail, white, s * .093, .088, .281, .097, .101, .152, -.36, s * .48);
    oval(bird, down, s * .267, -.248, .62, .047, .069, .025, -.26, s * .36, -s * .35);
    oval(bird, down, s * .349, -.18, .595, .031, .046, .021, -.17, s * .49, -s * .41);

    const leg = joint(tumble, s * .231, -.44), foot = joint(leg, 0, -.434);
    legs.push(leg);
    feet.push(foot);
    oval(leg, down, 0, -.072, 0, .149, .188, .154);
    oval(leg, cream, 0, -.036, 0, .155, .186, .165);
    stick(leg, orange, .062, 0, -.14, 0, 0, -.44, 0);
    oval(foot, orange, 0, -.04, -.027, .122, .086, .144);
    for (let j = -1; j <= 1; j++) {
      oval(foot, mango, j * .079, -.066, -.145 + abs(j) * .033, .065, .06, .182 - abs(j) * .021, 0, -j * .36);
    }
  }
  oval(tail, down, 0, .218, .259, .146, .178, .334, -.78);
  oval(tail, white, 0, .236, .274, .142, .17, .326, -.78);

  // The twin thrusters leave the centre of the back free for the mushroom creel.
  const pack = joint(bird, 0, -.017, .449);
  const steel = 0x324364, aqua = 0x36dada, brass = 0xffbb34;
  oval(pack, steel, 0, .016, .095, .55, .285, .171);
  for (const s of sides) {
    const jet = joint(pack, s * .466, 0, .102);
    jet.rotation.z = s * .088;
    oval(jet, red, 0, .25, 0, .163, .216, .163);
    stick(jet, 0x6fa8c3, .16, 0, -.186, 0, 0, .25, 0);
    stick(jet, steel, .177, 0, -.26, 0, 0, -.122, 0);
    stick(jet, steel, .171, 0, .15, 0, 0, .24, 0);
    stick(jet, aqua, .18, 0, .166, 0, 0, .203, 0);
    stick(jet, brass, .179, 0, -.253, 0, 0, -.2, 0);
    stick(jet, 0x27354e, .129, 0, -.314, 0, 0, -.252, 0);
    oval(jet, white, 0, .017, .159, .072, .072, .022);
    oval(jet, 0x059faf, 0, .017, .17, .056, .056, .02);
    const flame = joint(jet, 0, -.299);
    flames.push(flame);
    stick(flame, 0xff5724, .129, 0, 0, 0, 0, -.61, 0, point);
    oval(flame, 0xffad19, 0, -.1, .003, .14, .207, .14);
    stick(flame, 0xffe941, .11, 0, -.025, .07, 0, -.422, .044, point);
    oval(flame, 0xfffee1, 0, -.107, .113, .065, .126, .055);
  }

  const creel = joint(bird, 0, .183, .7);
  const wicker = 0xb85a1f, straw = 0xffc24a;
  stamp(creel, new T.CylinderGeometry(1, .75, 1, 20), 0x984219, 0, 0, 0, .32, .35, .203);
  oval(creel, 0x733317, 0, .175, 0, .313, .019, .198);
  for (let i = 0; i < 5; i++) {
    rim(creel, i % 2 ? 0xe3832d : 0xf8a53d, -.144 + i * .067, 0, .247 + i * .015, .159 + i * .01, .031);
  }
  for (let i = 0; i < 14; i++) {
    const x = cos(i * PI / 7), z = sin(i * PI / 7);
    stick(creel, i % 2 ? wicker : straw, .022, x * .247, -.16, z * .162, x * .33, .167, z * .215);
  }
  rim(creel, straw, .175, 0, .326, .207, .038);
  rim(creel, wicker, -.165, 0, .248, .159, .026);
  stamp(creel, new T.TorusGeometry(.31, .029, 6, 20, PI), wicker, 0, .158, -.035, 1, 1, 1);
  for (const s of sides) {
    const y = .255 + s * .033;
    oval(creel, cream, s * .11, y - .053, .044, .057, .101, .057);
    oval(creel, red, s * .13, y + .033, .044, .129, .099, .118, 0, 0, -s * .35);
    oval(creel, white, s * .157, y + .07, .146, .031, .024, .016);
    oval(creel, white, s * .093, y + .053, .15, .016, .019, .012);
  }

  // Farmer. The belt line is the hinge for the chase lean and hit reaction.
  const hips = joint(farmer, 0, .815), torso = joint(hips), head = joint(torso, 0, 1.24, -.066);
  const hat = joint(head, 0, .33), mess = joint(hat);
  const thighs = [], shins = [], boots = [], arms = [];
  const denim = 0x2363af, navy = 0x173c76, blue = 0x3987d0;
  const plaid = 0xd82927, check = 0x98202b, stripe = 0xff6745;
  const leather = 0x693323, sole = 0x3a2022, hair = 0x58251c;
  const skin = 0xffa05e, cheek = 0xf67846;
  oval(torso, plaid, 0, .527, 0, .569, .445, .38);
  oval(torso, denim, 0, .213, 0, .541, .379, .41);
  oval(torso, denim, 0, .417, -.259, .368, .297, .162);
  oval(torso, navy, 0, .395, -.409, .184, .132, .028);
  oval(torso, blue, 0, .406, -.42, .174, .121, .028);
  stamp(torso, block, denim, 0, .483, -.438, .339, .055, .026);
  stick(torso, brass, .009, -.155, .473, -.455, .155, .473, -.455);
  oval(torso, skin, 0, .889, -.021, .245, .225, .246);
  oval(head, skin, 0, 0, 0, .528, .49, .46);
  oval(head, skin, 0, -.166, -.094, .479, .326, .413);
  oval(head, ink, 0, -.303, -.455, .192, .092, .052);
  oval(head, cream, 0, -.302, -.47, .161, .065, .05);
  stick(head, 0xc98259, .009, -.142, -.311, -.517, .142, -.311, -.517);
  oval(head, hair, 0, .068, .185, .535, .424, .36);
  for (const s of sides) {
    const thigh = joint(hips, s * .242), shin = joint(thigh, 0, -.313);
    const boot = joint(shin, 0, -.29);
    thighs.push(thigh);
    shins.push(shin);
    boots.push(boot);
    oval(thigh, denim, 0, -.127, 0, .203, .316, .216);
    oval(shin, denim, 0, -.047, 0, .184, .231, .184);
    stick(shin, navy, .182, 0, -.146, 0, 0, -.038, 0);
    stick(shin, blue, .19, 0, -.12, 0, 0, -.048, 0);
    oval(boot, leather, 0, .003, 0, .173, .192, .169);
    oval(boot, leather, 0, -.052, -.103, .19, .145, .288);
    oval(boot, sole, 0, -.153, -.104, .196, .059, .299);
    for (let j = 0; j < 2; j++) {
      stick(boot, 0xefac58, .014, -.083, .061 - j * .021, -.211 - j * .049, .083, .061 - j * .021, -.211 - j * .049);
    }
    // Shoulder straps and the turned-down collar.
    oval(torso, stripe, s * .184, .831, -.209, .121, .19, .06, -.25, s * .25, -s * .51);
    oval(torso, denim, s * .328, .733, -.191, .09, .277, .119, .66, s * -.15, -s * .21);
    oval(torso, denim, s * .305, .695, .204, .086, .31, .11, -.59, s * .17, -s * .33);
    oval(torso, navy, s * .27, .604, -.355, .067, .067, .034);
    oval(torso, brass, s * .27, .606, -.372, .051, .051, .031);
    oval(torso, 0xffe498, s * .26, .624, -.398, .017, .017, .008);
    const arm = joint(torso, s * .493, .683);
    arms.push(arm);
    oval(arm, plaid, s * .066, -.128, 0, .191, .276, .202, -.1, 0, s * .24);
    stick(arm, check, .194, s * .077, -.196, .004, s * .063, -.13, 0);
    stick(arm, stripe, .188, s * .055, -.088, -.004, s * .05, -.064, -.006);
    oval(arm, check, s * .066, -.122, -.178, .036, .199, .028, 0, 0, s * .24);
    oval(arm, stripe, s * .148, -.126, -.164, .018, .163, .019, 0, 0, s * .24);
    stick(arm, 0x992227, .165, s * .108, -.371, -.012, s * .084, -.26, .01);
    stick(arm, 0xff5939, .172, s * .105, -.354, -.008, s * .09, -.287, .005);
    oval(arm, skin, s * .123, -.392, -.13, .135, .132, .231, -.39);
    oval(arm, skin, s * .13, -.465, -.307, .155, .16, .163);
    oval(arm, cheek, s * .028, -.42, -.371, .079, .089, .091);
    oval(arm, skin, s * .021, -.401, -.366, .079, .087, .086);

    oval(head, skin, s * .532, -.057, .006, .13, .163, .095);
    oval(head, cheek, s * .575, -.066, -.06, .073, .091, .032);
    oval(head, hair, s * .452, .104, -.13, .094, .218, .095, 0, 0, s * .135);
    oval(head, cheek, s * .348, -.131, -.337, .145, .115, .074, -.15, -s * .68);
    oval(head, white, s * .182, .038, -.428, .145, .15, .067, .1, -s * .3);
    oval(head, ink, s * .134, .026, -.487, .065, .093, .033, .05, -s * .2);
    oval(head, white, s * .134 + .016, .056, -.519, .018, .021, .008);
    oval(head, hair, s * .187, .151, -.455, .199, .053, .053, .1, -s * .29, s * .37);
    oval(head, hair, s * .15, -.195, -.514, .187, .102, .085, 0, -s * .172, -s * .166);
    oval(head, hair, s * .319, -.189, -.453, .11, .062, .068, -.1, -s * .47, s * .433);
    oval(head, 0x894024, s * .148, -.165, -.587, .087, .017, .011, 0, -s * .19, -s * .112);
  }
  oval(head, 0xff7545, 0, -.084, -.522, .158, .128, .142);
  oval(head, 0xffb76b, -.023, -.041, -.642, .062, .029, .014, .27);

  const fork = joint(arms[1], .131, -.465, -.313);
  stick(fork, 0x894123, .041, 0, -.813, 0, 0, 1.08, 0);
  stick(fork, 0xffac4e, .046, 0, -.806, 0, 0, -.74, 0);
  stick(fork, steel, .063, 0, .887, 0, 0, 1.067, 0);
  stick(fork, brass, .067, 0, .921, 0, 0, .968, 0);
  const metal = 0x8299ae;
  stick(fork, metal, .039, -.134, 1.057, 0, .134, 1.057, 0);
  for (let j = -1; j <= 1; j++) {
    const x = j * .195, y = 1.424 - abs(j) * .039;
    if (j) stick(fork, metal, .033, j * .119, 1.054, 0, x, 1.131, 0);
    stick(fork, metal, .029, x, j ? 1.118 : 1.046, 0, x, y, 0);
    stick(fork, 0xd6e6ee, .045, x, y - .027, 0, x, y + .107, 0, point);
  }

  hat.rotation.x = .122;
  mess.rotation.y = PI;
  oval(hat, 0xcf7320, 0, 0, 0, .826, .074, .729);
  oval(hat, straw, 0, .024, 0, .822, .072, .725);
  rim(hat, 0xf89b27, .016, 0, .799, .701, .032);
  rim(hat, 0xffdf71, .053, 0, .741, .644, .009);
  stamp(hat, new T.CylinderGeometry(.438, .554, .321, 28), straw, 0, .217, 0, 1, 1, .933);
  oval(hat, 0xffd056, 0, .369, 0, .451, .072, .424);
  rim(hat, 0xf69e2b, .366, 0, .432, .404, .015);
  rim(hat, 0xf7ab33, .306, 0, .461, .432, .009);
  rim(hat, 0xffdf71, .27, 0, .476, .446, .009);
  stamp(hat, new T.CylinderGeometry(.513, .556, .125, 28), 0xb8361e, 0, .152, 0, 1, 1, .94);
  rim(hat, 0xe65a27, .209, 0, .509, .481, .013);
  oval(mess, white, -.035, .252, -.474, .262, .203, .057, .295);
  oval(mess, white, .021, .102, -.534, .273, .037, .208);
  oval(mess, white, -.193, .042, -.665, .054, .08, .069);
  oval(mess, white, -.193, -.028, -.721, .034, .102, .029);
  oval(mess, white, .118, .018, -.706, .039, .105, .049);
  oval(mess, white, .255, .15, -.466, .049, .069, .037);
  oval(mess, mango, -.065, .251, -.533, .134, .13, .081, .293);
  oval(mess, 0xffec8a, -.104, .291, -.607, .034, .024, .011);

  const clothes=[];
  function outfit(id,hideComb=false){
    const group=joint(bird);
    group.wings=wings.map(wing=>joint(wing));
    group.hideComb=hideComb;
    clothes[id]=group;
    return group;
  }
  function coat(node,color,topY){
    const shell=egg.clone(),pos=shell.attributes.position;
    // Trim a copy of the actual body at the neckline, leaving the wings free.
    const indices=[],faces=shell.index.array;
    for(let i=0;i<faces.length;i+=3){
      if(Math.min(pos.getY(faces[i]),pos.getY(faces[i+1]),pos.getY(faces[i+2]))*.716<topY-.0001){
        indices.push(faces[i],faces[i+1],faces[i+2]);
      }
    }
    shell.setIndex(indices);
    for(let i=0;i<pos.count;i++){
      const y=pos.getY(i),cut=topY/.716;
      if(y<=cut)continue;
      const angle=(i%29)*PI/14,r=Math.sqrt(1-cut*cut);
      pos.setXYZ(i,-cos(angle)*r*(1-.105*cut),cut,sin(angle)*r*(1-.06*cut)-.17*cut);
    }
    stamp(node,shell,color,0,0,0,.729,.739,.72);
  }
  const kit={T,stamp,oval,rim,stick,block,rod,point,sides,coat,outfit};
  stageOutfits(kit);farmOutfits(kit);
  function dress(id){
    comb.visible=!clothes[id]?.hideComb;
    clothes.forEach((part,i)=>{
      part.visible=i===id;
      for(const sleeve of part.wings)sleeve.visible=part.visible;
    });
  }
  dress(0);
  for (const [node, batch] of batches) {
    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(batch.positions, 3));
    geometry.setAttribute('normal', new T.Float32BufferAttribute(batch.normals, 3));
    geometry.setAttribute('color', new T.Float32BufferAttribute(batch.rgb, 3));
    geometry.setIndex(batch.indices);
    node.add(new T.Mesh(geometry, flames.includes(node) ? glow : paint));
  }
  batches.clear();

  function animate(timeSeconds, { roll, air, jet, basket, stumble, splat, shoot, home }) {
    const t = timeSeconds, rolling = roll != null;
    const stride = sin(17 * t), recovery = cos(17 * t), breath = sin(3.9 * t);
    const running = !home && !air && !jet && !rolling;
    const bob = running ? .061 * stride * stride : 0;
    tumble.position.y = rolling ? .604 : 1 + bob;
    tumble.rotation.x = rolling ? -2 * PI * roll : 0;
    tumble.scale.set(rolling ? 1.035 : 1, rolling ? .795 : 1, rolling ? .795 : 1);
    bird.position.y = home ? .014 * breath : 0;
    bird.rotation.x = rolling ? 0 : shoot ? -.34 : stumble ? .28 : jet ? -.215 : home ? .04 : -.1 + .043 * recovery;
    bird.rotation.y = rolling ? 0 : home ? .104 * sin(t * 1.71) : .054 * stride;
    bird.rotation.z = rolling ? 0 : stumble ? .26 * sin(t * 32) : home ? .037 * breath : .068 * stride;
    comb.scale.y = rolling ? .31 : 1;
    comb.rotation.x = rolling ? -.31 : .14 * recovery;
    bill.scale.z = rolling ? .409 : 1;
    tail.scale.setScalar(rolling ? .45 : basket ? .74 : 1);
    tail.rotation.x = rolling ? -.58 : shoot ? -.82 : basket ? .42 : -.082 + .142 * cos(t * 19);
    eyes.scale.y = max(.07, min(1, (1 - cos(2.17 * t + 2.1)) * 78));
    pack.visible = !!jet;
    creel.visible = !!basket;
    if (basket) {
      creel.scale.setScalar(rolling ? .57 : 1);
      creel.position.z = rolling ? .602 : .7;
      creel.rotation.z = .064 * stride;
    }
    for (let i = 0; i < 2; i++) {
      const s = sides[i], a = stride * s;
      const wing = wings[i], leg = legs[i], foot = feet[i];
      wing.rotation.x = rolling ? -.027 : home ? .13 * breath : .303 * a;
      wing.rotation.z = s * (rolling ? -.21 : air || jet ? 1.31 + .42 * sin(t * 25) :
        stumble ? 1.2 + .46 * a : shoot ? .94 : home ? .115 + .088 * breath : .315 + .144 * recovery);
      wing.rotation.y = s * (rolling ? -.39 : air || jet ? .82 : home ? .015 : .151);
      leg.position.y = rolling ? -.326 : -.44 + (running ? .121 * max(0, s * recovery) : 0);
      const swing = rolling ? 1.24 : home ? 0 : jet ? -1.023 + .22 * a : air ? .93 * s : .992 * a;
      leg.rotation.x = swing;
      foot.rotation.x = (rolling ? 1.32 : swing * .495) - swing;
      if (jet) flames[i].scale.y = 1 + .23 * sin(44 * t + i * 2) + .121 * sin(67 * t);
    }

    const pace = home ? 0 : sin(t * 12.5), lift = home ? 0 : cos(t * 12.5);
    hips.position.y = .815 + .063 * pace * pace;
    torso.rotation.x = splat ? .41 : home ? .004 * breath : -.16 + .037 * lift;
    torso.rotation.y = splat ? -.203 : .102 * pace;
    torso.rotation.z = splat ? .148 * sin(27 * t) : -.051 * pace;
    head.rotation.x = splat ? .184 : home ? .021 * breath : .189 + .053 * pace * pace;
    head.rotation.y = home ? .121 * sin(1.7 * t) : -.074 * pace;
    mess.visible = !!splat;
    for (let i = 0; i < 2; i++) {
      const s = sides[i], step = pace * s, bend = max(0, lift * s);
      thighs[i].rotation.x = .787 * step + .316 * bend;
      shins[i].rotation.x = -.13 * abs(step) - 1.03 * bend;
      boots[i].rotation.x = -.62 * step + .408 * bend;
      arms[i].rotation.x = splat ? 1.156 + .22 * step : home ? .038 * breath : .181 - (i ? .47 : .914) * step;
      arms[i].rotation.z = s * (splat ? .59 : home ? .063 : .126);
    }
    fork.rotation.x = -.34 - .81 * arms[1].rotation.x - torso.rotation.x;
    fork.rotation.z = home ? -.258 : -.37 + .05 * lift;
  }

  animate(0, { home: true });
  return { chicken, farmer, animate, dress };
}
