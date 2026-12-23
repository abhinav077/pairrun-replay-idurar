// After the app's own setup (its owner and settings): 40 clients and 40 invoices with fixed ids and
// dates. Written past the app's models, so the same file works on every version of them.
const mongoose = require('mongoose');

const id = (kind, n) => new mongoose.Types.ObjectId(`${kind}${String(n).padStart(24 - kind.length, '0')}`);
const two = (n) => String(n).padStart(2, '0');

async function main() {
  await mongoose.connect(process.env.DATABASE);
  const { db } = mongoose.connection;
  const owner = await db.collection('admins').findOne({});
  const clients = [];
  const invoices = [];
  for (let n = 1; n <= 40; n++) {
    const day = new Date(Date.UTC(2026, 0, n, 9));
    clients.push({
      _id: id('c', n), removed: false, enabled: true, name: `Client ${two(n)}`, phone: `555-01${two(n)}`,
      country: 'IE', email: `client${n}@example.com`, address: `${n} Test Street`, createdBy: owner._id,
      created: day, updated: day, __v: 0,
    });
    const items = [1, 2, 3].map((k) => ({
      _id: id('d', n * 10 + k), itemName: `Item ${k}`, description: `Part ${k} of invoice ${n}`,
      quantity: k, price: 10 * n, total: 10 * n * k,
    }));
    const total = items.reduce((sum, item) => sum + item.total, 0);
    invoices.push({
      _id: id('e', n), removed: false, createdBy: owner._id, number: n, year: 2026, date: day,
      expiredDate: new Date(Date.UTC(2026, 5, n, 9)), client: id('c', n), items, taxRate: 0, subTotal: total,
      taxTotal: 0, total, currency: 'USD', credit: 0, discount: 0, payment: [], paymentStatus: 'unpaid',
      isOverdue: false, approved: false, notes: '', status: 'sent', files: [], created: day, updated: day, __v: 0,
    });
  }
  await db.collection('clients').insertMany(clients);
  await db.collection('invoices').insertMany(invoices);
  await mongoose.disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
