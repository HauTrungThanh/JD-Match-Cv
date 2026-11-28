import { mkdir, open, readFile, rm, stat } from 'node:fs/promises'
import { join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'

export async function openLocalStore(directory) {
  const uploads = join(directory, 'uploads')
  await mkdir(uploads, { recursive: true, mode: 0o700 })
  const db = new DatabaseSync(join(directory, 'recruiting.sqlite'))
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS records (
      key TEXT PRIMARY KEY, scope TEXT, secondary TEXT, value TEXT NOT NULL, expires INTEGER
    );
    CREATE INDEX IF NOT EXISTS records_scope ON records(scope);
    CREATE INDEX IF NOT EXISTS records_secondary ON records(secondary);
    CREATE TABLE IF NOT EXISTS rate_limits (key TEXT PRIMARY KEY, count INTEGER NOT NULL, expires INTEGER NOT NULL);
  `)
  const get = db.prepare('SELECT value FROM records WHERE key = ? AND (expires IS NULL OR expires > unixepoch())')
  const list = {
    scope: db.prepare('SELECT value FROM records WHERE scope = ?'),
    secondary: db.prepare('SELECT value FROM records WHERE secondary = ?'),
  }
  const create = db.prepare('INSERT OR IGNORE INTO records (key, scope, secondary, value, expires) VALUES (?, ?, ?, ?, ?)')
  const update = db.prepare('UPDATE records SET value = ? WHERE key = ?')
  const remove = db.prepare('DELETE FROM records WHERE key = ?')
  const purge = db.prepare('DELETE FROM rate_limits WHERE expires <= unixepoch()')
  const purgeRecords = db.prepare('DELETE FROM records WHERE expires <= unixepoch()')
  const bump = db.prepare(`
    INSERT INTO rate_limits (key, count, expires) VALUES (?, 1, ?)
    ON CONFLICT(key) DO UPDATE SET count = count + 1 RETURNING count
  `)

  return {
    async get(key) {
      const row = get.get(key)
      return row ? JSON.parse(row.value) : null
    },
    async list(key, index = 'scope') {
      return list[index].all(key).map((row) => JSON.parse(row.value))
    },
    async create(key, value, { scope = null, secondary = null, expires = null } = {}) {
      if (expires !== null) purgeRecords.run()
      return create.run(key, scope, secondary, JSON.stringify(value), expires).changes === 1
    },
    async update(key, value) {
      return update.run(JSON.stringify(value), key).changes === 1
    },
    async remove(key) { remove.run(key) },
    async bump(key, expires) {
      purge.run()
      return Number(bump.get(key, expires).count)
    },
    async putFile(key, bytes) {
      const file = await open(join(uploads, key), 'wx', 0o600)
      try { await file.writeFile(bytes) } finally { await file.close() }
    },
    async getFile(key) {
      const path = join(uploads, key)
      const size = (await stat(path)).size
      return { bytes: await readFile(path), size }
    },
    async removeFile(key) { await rm(join(uploads, key), { force: true }) },
    close() { db.close() },
  }
}
