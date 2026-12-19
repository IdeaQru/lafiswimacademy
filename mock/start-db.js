// Menjalankan MongoDB lokal (embedded) di 127.0.0.1:27017 dengan data persisten di ./data
// Cocok dengan MONGODB_URI di backend/.env (mongodb://0.0.0.0:27017/lafi_swimming)
const path = require('path');
const fs = require('fs');
const { MongoMemoryServer } = require('mongodb-memory-server');

(async () => {
  const dbPath = path.join(__dirname, 'data');
  fs.mkdirSync(dbPath, { recursive: true });
  const mongod = await MongoMemoryServer.create({
    instance: { port: 27017, dbPath, storageEngine: 'wiredTiger', ip: '127.0.0.1' },
  });
  console.log('✅ MongoDB mock berjalan di', mongod.getUri());
  console.log('   Data tersimpan di:', dbPath);
  console.log('   Tekan Ctrl+C untuk berhenti.');
  const stop = async () => { await mongod.stop(); process.exit(0); };
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
})().catch((e) => { console.error('❌', e); process.exit(1); });
