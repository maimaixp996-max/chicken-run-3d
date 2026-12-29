const { readFileSync, writeFileSync, renameSync, rmSync } = require('node:fs');

const MAX_BODY = 2048;
const decoder = new TextDecoder('utf-8', { fatal: true });

function validEntry(entry) {
  return entry && typeof entry.id === 'string' && /^[0-9a-f]{32}$/.test(entry.id)
    && typeof entry.name === 'string' && entry.name.trim().length > 0
    && [...entry.name].length <= 12 && !/[\uD800-\uDFFF]/u.test(entry.name)
    && Number.isSafeInteger(entry.score) && entry.score >= 0 && entry.score % 10 === 0;
}

function load(filename) {
  let data;
  try {
    data = readFileSync(filename, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
  const rows = JSON.parse(data);
  if (!Array.isArray(rows) || !rows.every(row => validEntry(row) && row.score > 0)
      || new Set(rows.map(row => row.id)).size !== rows.length) {
    throw new Error('Invalid score file');
  }
  return rows.sort((a, b) => b.score - a.score);
}

function save(filename, rows) {
  const temp = `${filename}.${process.pid}.tmp`;
  try {
    writeFileSync(temp, JSON.stringify(rows), { mode: 0o600 });
    renameSync(temp, filename);
  } catch (error) {
    rmSync(temp, { force: true });
    throw error;
  }
}

function createScores(filename) {
  let rows;

  function leaderboard({ id, name, score }) {
    rows ??= load(filename);
    const index = rows.findIndex(row => row.id === id);
    let player = rows[index];
    if (score > 0 && (!player || score > player.score || name !== player.name)) {
      const next = rows.slice();
      player = { id, name, score: Math.max(score, player?.score ?? 0) };
      next[index < 0 ? rows.length : index] = player;
      next.sort((a, b) => b.score - a.score);
      // Publish the new board only after its file has been replaced successfully.
      save(filename, next);
      rows = next;
    }

    const top = [];
    let rank = 0;
    for (let i = 0; i < Math.min(50, rows.length); i++) {
      const row = rows[i];
      if (i === 0 || row.score !== rows[i - 1].score) rank = i + 1;
      top.push({ name: row.name, score: row.score, rank, me: row === player });
    }
    const me = player ? {
      name: player.name,
      score: player.score,
      rank: rows.findIndex(row => row.score === player.score) + 1
    } : null;
    return { top, me, total: rows.length };
  }

  return function handle(req, res) {
    function reply(status, body) {
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(body));
    }

    if (req.url.split('?', 1)[0] !== '/api/scores') return reply(404, { error: '未找到接口' });
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return reply(405, { error: '请使用 POST 请求' });
    }
    if (!/^application\/json\s*(?:;|$)/i.test(req.headers['content-type'] || '')) {
      return reply(415, { error: '请使用 application/json' });
    }

    const chunks = [];
    let size = 0;
    req.on('error', () => {
      if (!res.writableEnded) reply(400, { error: '请求读取失败' });
    });
    req.on('data', chunk => {
      if (res.writableEnded) return;
      size += chunk.length;
      if (size > MAX_BODY) return reply(413, { error: '请求内容过大' });
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (res.writableEnded) return;
      let entry;
      try {
        const bytes = chunks.length === 1 ? chunks[0] : Buffer.concat(chunks, size);
        entry = JSON.parse(decoder.decode(bytes));
      } catch {
        return reply(400, { error: 'JSON 格式错误' });
      }
      if (!validEntry(entry)) return reply(400, { error: '玩家编号、昵称或分数无效' });
      let result;
      try {
        result = leaderboard(entry);
      } catch {
        return reply(500, { error: '排行榜读写失败' });
      }
      reply(200, result);
    });
  };
}

module.exports = createScores;
