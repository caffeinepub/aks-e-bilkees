import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import FaqLib "../lib/faq";
import FaqTypes "../types/faq";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  faqState : FaqLib.State,
) {
  public query func listFaqs() : async [FaqTypes.FaqItem] {
    FaqLib.listAll(faqState);
  };

  public query func getFaq(id : Common.FaqId) : async ?FaqTypes.FaqItem {
    FaqLib.getById(faqState, id);
  };

  public shared ({ caller }) func createFaq(input : FaqTypes.CreateFaqInput) : async FaqTypes.FaqItem {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create FAQs");
    };
    FaqLib.create(faqState, input);
  };

  public shared ({ caller }) func updateFaq(id : Common.FaqId, input : FaqTypes.CreateFaqInput) : async ?FaqTypes.FaqItem {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update FAQs");
    };
    FaqLib.update(faqState, id, input);
  };

  public shared ({ caller }) func deleteFaq(id : Common.FaqId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete FAQs");
    };
    FaqLib.deleteFaq(faqState, id);
  };
};
