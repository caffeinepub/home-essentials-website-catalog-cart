import Map "mo:core/Map";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Migration "migration";

(with migration = Migration.run)
actor {
  type Category = {
    id : Nat;
    name : Text;
  };

  module Category {
    public func compare(category1 : Category, category2 : Category) : Order.Order {
      Nat.compare(category1.id, category2.id);
    };
  };

  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Float;
    categoryId : Nat;
    affiliateUrl : Text;
  };

  module Product {
    public func compare(product1 : Product, product2 : Product) : Order.Order {
      Nat.compare(product1.id, product2.id);
    };
  };

  let categories = Map.fromIter<Nat, Category>(
    [(1, { id = 1; name = "Furniture" }), (2, { id = 2; name = "Electronics" }), (3, { id = 3; name = "Kitchenware" })].values(),
  );

  let products = Map.fromIter<Nat, Product>(
    [
      (
        1,
        {
          id = 1;
          name = "Sofa";
          description = "Comfortable 3-seater sofa.";
          price = 499.99;
          categoryId = 1;
          affiliateUrl = "https://retailer.com/sofa-1";
        },
      ),
      (
        2,
        {
          id = 2;
          name = "Dining Table";
          description = "6-person wooden table.";
          price = 299.99;
          categoryId = 1;
          affiliateUrl = "https://retailer.com/dining-table-2";
        },
      ),
      (
        3,
        {
          id = 3;
          name = "Smart TV";
          description = "55 inch 4K Smart TV.";
          price = 799.99;
          categoryId = 2;
          affiliateUrl = "https://retailer.com/smart-tv-3";
        },
      ),
      (
        4,
        {
          id = 4;
          name = "Blender";
          description = "High-speed blender for smoothies.";
          price = 99.99;
          categoryId = 3;
          affiliateUrl = "https://retailer.com/blender-4";
        },
      ),
    ].values(),
  );

  public query ({ caller }) func listCategories() : async [Category] {
    categories.values().toArray().sort();
  };

  public query ({ caller }) func listProducts(categoryId : ?Nat, search : ?Text) : async [Product] {
    products.values().toArray().sort().filter(
      func(product) {
        let categoryMatch = switch (categoryId) {
          case (null) { true };
          case (?id) { product.categoryId == id };
        };

        let searchMatch = switch (search) {
          case (null) { true };
          case (?term) {
            product.name.toLower().contains(#text (term.toLower())) or product.description.toLower().contains(#text (term.toLower()));
          };
        };
        categoryMatch and searchMatch;
      }
    );
  };

  public query ({ caller }) func getProductById(id : Nat) : async Product {
    switch (products.get(id)) {
      case (?product) { product };
      case (null) { Runtime.trap("Product not found") };
    };
  };
};
