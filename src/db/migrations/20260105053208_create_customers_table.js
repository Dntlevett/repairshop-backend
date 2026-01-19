exports.up = function (knex) {
  return knex.schema.createTable("customers", (table) => {
    table.increments("id").primary();
    table.string("name").notNullable();
    table.string("phone").notNullable();
    table.string("email").nullable();
    table.string("address_line1").nullable();
    table.string("address_line2").nullable();
    table.string("city").nullable();
    table.string("postal_code").nullable();
    table.timestamps(true, true);
  });
};
exports.down = function (knex) {
  return knex.schema.dropTableIfExists("customers");
};
