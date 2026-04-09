import Common "common";

module {
  public type FaqItem = {
    id : Common.FaqId;
    question : Text;
    answer : Text;
    createdAt : Common.Timestamp;
  };

  public type CreateFaqInput = {
    question : Text;
    answer : Text;
  };
};
