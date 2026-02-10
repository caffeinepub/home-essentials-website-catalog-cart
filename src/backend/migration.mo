import Map "mo:core/Map";
import Nat "mo:core/Nat";

module {
  type OldProduct = {
    id : Nat;
    name : Text;
    description : Text;
    price : Float;
    categoryId : Nat;
  };

  type OldActor = {
    products : Map.Map<Nat, OldProduct>;
  };

  type NewProduct = {
    id : Nat;
    name : Text;
    description : Text;
    price : Float;
    categoryId : Nat;
    affiliateUrl : Text;
  };

  type NewActor = {
    products : Map.Map<Nat, NewProduct>;
  };

  public func run(old : OldActor) : NewActor {
    let newProducts = old.products.map<Nat, OldProduct, NewProduct>(
      func(_id, oldProduct) {
        {
          oldProduct with affiliateUrl = "";
        };
      }
    );
    { products = newProducts };
  };
};
