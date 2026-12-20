const source = db.getSiblingDB("tickets_=5000").todos;
const tickets = source.find().toArray();
for (const name of ["tickets_dev", "tickets_prod"]) {
  const target = db.getSiblingDB(name).todos;
  for (const ticket of tickets) {
    if (!target.findOne({ _id: ticket._id })) target.insertOne(ticket);
  }
  print(name + ": " + target.countDocuments() + " tickets");
}
