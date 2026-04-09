import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import ContentTypes "../types/content";
import ContentLib "../lib/content";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  contentState : ContentLib.State,
) {
  public query func listContents() : async [ContentTypes.ContentPublic] {
    ContentLib.listAll(contentState);
  };

  public query func getContent(id : Common.ContentId) : async ?ContentTypes.ContentPublic {
    ContentLib.getById(contentState, id);
  };

  public shared ({ caller }) func createContent(input : ContentTypes.CreateContentInput) : async ContentTypes.ContentPublic {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create content");
    };
    ContentLib.create(contentState, input);
  };

  public shared ({ caller }) func deleteContent(id : Common.ContentId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete content");
    };
    ContentLib.deleteContent(contentState, id);
  };

  public shared ({ caller }) func updateContent(id : Common.ContentId, input : ContentTypes.CreateContentInput) : async { #ok : ContentTypes.ContentPublic; #err : Text } {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Only admins can update content");
    };
    switch (ContentLib.update(contentState, id, input)) {
      case (?updated) { #ok(updated) };
      case null { #err("Content not found") };
    };
  };
};
