const mongoose = require('mongoose');
const Item = require('./models/Item');

const MONGO_URI = 'mongodb://localhost:27017/itemsdb';

const items = [
  { name: 'Item A', description: 'This is the first item in the list' },
  { name: 'Item B', description: 'This is the second item in the list' },
  { name: 'Item C', description: 'This is the third item in the list' },
  { name: 'Item D', description: 'This is the fourth item in the list' },
  { name: 'Item E', description: 'This is the fifth item in the list' },
  { name: 'Item F', description: 'This is the sixth item in the list' },
];

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB');
    await Item.deleteMany({});
    console.log('🗑️  Cleared existing items');
    await Item.insertMany(items);
    console.log(`✅ Seeded ${items.length} items successfully`);
    mongoose.disconnect();
  })
  .catch(err => {
    console.error('❌ Error:', err);
    process.exit(1);
  });
