// Point d’entrée CommonJS pour N0C / Passenger.
const path = require('node:path')
const fs = require('node:fs')
const [major,minor] = process.versions.node.split('.').map(Number)
if (major < 22 || major === 22 && minor < 13) throw Error('Choisissez Node.js 24 ou 22.13+ avec node:sqlite dans N0C.')
require('node:sqlite')
process.umask(0o077)
const envFile = path.resolve(__dirname, '../3ardalink-data/3ardalink.env')
try {
  process.loadEnvFile(envFile)
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}
process.env.N0C_APP='1'
process.env.PUBLIC_URL ||= 'https://itsup-dz.com/3ardaLink/'
process.env.COOKIE_SECURE ||= '1'
process.env.DB ||= path.resolve(__dirname,'../3ardalink-data/site.sqlite')
if (!path.isAbsolute(process.env.DB)) throw Error('DB doit être un chemin absolu hors du répertoire public.')
fs.mkdirSync(path.dirname(process.env.DB),{recursive:true,mode:0o700})
if (process.env.ADMIN_EMAIL && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(process.env.ADMIN_EMAIL)) throw Error('Vérifiez ADMIN_EMAIL.')
if (process.env.ADMIN_PASSWORD && (process.env.ADMIN_PASSWORD.length<8||process.env.ADMIN_PASSWORD.length>128||process.env.ADMIN_PASSWORD!==process.env.ADMIN_PASSWORD.trim())) throw Error('Vérifiez ADMIN_PASSWORD (8 à 128 caractères, sans espace aux extrémités).')
import('./site/server.mjs').catch(err=>{console.error(err);process.exit(1)})
