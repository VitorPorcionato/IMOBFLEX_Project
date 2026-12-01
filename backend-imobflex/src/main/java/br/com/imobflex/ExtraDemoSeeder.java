package br.com.imobflex;

import java.math.BigDecimal;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@Profile({"demo", "extra-demo"})
@Order(50)
class ExtraDemoSeeder implements ApplicationRunner {
  private static final String MARKER = "DEMO_EXTRA_10_V1";
  private final Db db;
  private final ImageStorage images;

  ExtraDemoSeeder(Db db, ImageStorage images) {
    this.db = db;
    this.images = images;
  }

  @Override
  @Transactional(rollbackFor = Exception.class)
  public void run(ApplicationArguments arguments) throws Exception {
    var owners =
        db.list(
            "SELECT id FROM users WHERE email='proprietario@example.test' AND role='OWNER' AND"
                + " active=TRUE FOR UPDATE");
    if (owners.isEmpty() || db.count("SELECT COUNT(*) FROM audit WHERE action=?", MARKER) > 0)
      return;
    var brokers =
        db.list(
            "SELECT id FROM users WHERE email='corretor@example.test' AND role='BROKER' AND"
                + " active=TRUE");
    if (brokers.isEmpty()) return;
    long owner = Db.id(owners.getFirst(), "id");
    long broker = Db.id(brokers.getFirst(), "id");
    var references = CuratedDemoSeeder.rows("demo/curated/properties.tsv");
    var listings = CuratedDemoSeeder.rows("demo/extra-properties.tsv");
    if (listings.size() != 10 || listings.stream().anyMatch(row -> row.length != 13))
      throw new IllegalStateException("Invalid additional demo listings");

    for (String[] row : listings) {
      int photoIndex = Integer.parseInt(row[0]);
      var address = references.get(photoIndex);
      long id =
          db.insert(
              "INSERT INTO"
                  + " properties(title,type,purpose,description,cep,street,number,neighborhood,city,state,"
                  + "sale_price,rent_price,area,bedrooms,bathrooms,parking,owner_id,broker_id,latitude,longitude,status)"
                  + " VALUES (?,?,?,?,?,?,'s/n',?,?,?,?,?,?,?,?,?,?,?,?,?,'AVAILABLE')",
              row[1],
              row[2],
              row[3],
              "ANÚNCIO FICTÍCIO PARA DEMONSTRAÇÃO. Fotografias ilustrativas e localização"
                  + " aproximada. "
                  + row[4],
              address[4],
              address[5],
              address[7],
              address[8],
              address[9],
              decimal(row[5]),
              decimal(row[6]),
              decimal(row[7]),
              Integer.parseInt(row[8]),
              Integer.parseInt(row[9]),
              Integer.parseInt(row[10]),
              owner,
              broker,
              decimal(row[11]),
              decimal(row[12]));
      CuratedDemoSeeder.addPhotos(db, images, id, photoIndex);
    }
    db.audit(null, MARKER, "system", 0, "Dez anúncios fictícios adicionados ao catálogo");
  }

  private static BigDecimal decimal(String value) {
    return value.isBlank() ? null : new BigDecimal(value);
  }
}
