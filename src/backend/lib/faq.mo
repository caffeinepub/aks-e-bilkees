import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import FaqTypes "../types/faq";
import Common "../types/common";

module {
  public type State = {
    items : Map.Map<Common.FaqId, FaqTypes.FaqItem>;
    nextId : List.List<Nat>;
  };

  public func listAll(state : State) : [FaqTypes.FaqItem] {
    state.items.entries().map<(Common.FaqId, FaqTypes.FaqItem), FaqTypes.FaqItem>(
      func((_, item)) { item },
    ).toArray();
  };

  public func getById(
    state : State,
    id : Common.FaqId,
  ) : ?FaqTypes.FaqItem {
    state.items.get(id);
  };

  public func create(
    state : State,
    input : FaqTypes.CreateFaqInput,
  ) : FaqTypes.FaqItem {
    let id = state.nextId.at(0);
    state.nextId.put(0, id + 1);
    let item : FaqTypes.FaqItem = {
      id;
      question = input.question;
      answer = input.answer;
      createdAt = Time.now();
    };
    state.items.add(id, item);
    item;
  };

  public func update(
    state : State,
    id : Common.FaqId,
    input : FaqTypes.CreateFaqInput,
  ) : ?FaqTypes.FaqItem {
    switch (state.items.get(id)) {
      case (?existing) {
        let updated = { existing with question = input.question; answer = input.answer };
        state.items.add(id, updated);
        ?updated;
      };
      case null { null };
    };
  };

  public func deleteFaq(
    state : State,
    id : Common.FaqId,
  ) : () {
    state.items.remove(id);
  };
};
