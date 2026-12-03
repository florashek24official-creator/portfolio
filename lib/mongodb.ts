import { MongoClient } from 'mongodb'
import dns from 'dns'

// Fix for Node.js 17+ and Windows DNS resolution issues with MongoDB Atlas SRV records
dns.setDefaultResultOrder('ipv4first')
dns.setServers(['8.8.8.8', '1.1.1.1'])
dns.promises.setServers(['8.8.8.8', '1.1.1.1'])

declare global {
  var _mongoClient: MongoClient | undefined
  var _mongoConnecting: Promise<MongoClient> | undefined
  var _mongoClientPromise: Promise<MongoClient> | undefined
}

// Clear any stale rejected promise left over from previous hot-reloads
global._mongoClientPromise = undefined

export async function getClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    throw new Error('Please define the MONGODB_URI environment variable')
  }

  dns.setDefaultResultOrder('ipv4first')
  dns.setServers(['8.8.8.8', '1.1.1.1'])
  dns.promises.setServers(['8.8.8.8', '1.1.1.1'])

  if (global._mongoClient) {
    return global._mongoClient
  }

  if (!global._mongoConnecting) {
    const client = new MongoClient(uri)
    global._mongoConnecting = client
      .connect()
      .then((connected) => {
        global._mongoClient = connected
        global._mongoConnecting = undefined
        return connected
      })
      .catch((err) => {
        global._mongoClient = undefined
        global._mongoConnecting = undefined
        throw err
      })
  }

  return global._mongoConnecting
}

export async function getDB() {
  const client = await getClient()
  return client.db('portfolio')
}

export default getClient
