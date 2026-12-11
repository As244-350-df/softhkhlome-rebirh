import { createSsrServer } from '../server.js'

let serverPromise

async function getServer() {
  if (!serverPromise) {
    serverPromise = createSsrServer({ startServer: false })
  }
  return serverPromise
}

export default async function handler(req, res) {
  const app = await getServer()
  return app(req, res)
}
