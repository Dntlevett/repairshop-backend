exports.up = function (knex) {
  return knex.schema.createTable("devices", (table) => {
    table.increments("id").primary();
    table
      .integer("customer_id")
      .unsigned()
      .notNullable()
      .references("id")
      .inTable("customers")
      .onDelete("CASCADE");

    table.string("type").notNullable(); // Laptop, Desktop, Phone, Tablet
    table.string("brand").notNullable();
    table.string("model").notNullable();
    table.string("serial_number").notNullable();
    table.text("notes");

    table.timestamp("created_at").defaultTo(knex.fn.now());
  });
};

exports.down = function (knex) {
  return knex.schema.dropTable("devices");
};
