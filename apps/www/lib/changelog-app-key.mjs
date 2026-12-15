import { existsSync, readFileSync } from 'node:fs'

const DEFAULT_KEY_FILE = '/etc/secrets/openstead-changelog-reader.pem'

export function getChangelogAppPrivateKey() {
  const environmentKey = process.env.OPENSTEAD_CHANGELOG_PRIVATE_KEY
  if (environmentKey) return environmentKey.replace(/\\n/g, '\n')

  const keyFile = process.env.OPENSTEAD_CHANGELOG_PRIVATE_KEY_FILE || DEFAULT_KEY_FILE
  return existsSync(keyFile) ? readFileSync(keyFile, 'utf8') : null
}
