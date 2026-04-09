import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import ContentLib "../lib/content";
import EngagementLib "../lib/engagement";
import EngagementTypes "../types/engagement";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  contentState : ContentLib.State,
  userLikes : EngagementLib.LikesState,
  userHistory : EngagementLib.HistoryState,
  userDownloads : EngagementLib.DownloadsState,
) {
  public shared ({ caller }) func likeContent(id : Common.ContentId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let wasNew = EngagementLib.likeContent(userLikes, caller, id);
    if (wasNew) {
      ContentLib.incrementLike(contentState, id);
    };
  };

  public shared ({ caller }) func unlikeContent(id : Common.ContentId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let wasLiked = EngagementLib.unlikeContent(userLikes, caller, id);
    if (wasLiked) {
      ContentLib.decrementLike(contentState, id);
    };
  };

  public query ({ caller }) func isContentLiked(id : Common.ContentId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    EngagementLib.isLiked(userLikes, caller, id);
  };

  public query ({ caller }) func getLikedContentIds() : async [Common.ContentId] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    EngagementLib.getLikedContentIds(userLikes, caller);
  };

  public shared ({ caller }) func recordView(id : Common.ContentId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    EngagementLib.recordView(userHistory, caller, id);
  };

  public query ({ caller }) func getHistory() : async [EngagementTypes.HistoryEntry] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    EngagementLib.getHistory(userHistory, caller);
  };

  public shared ({ caller }) func recordDownload(id : Common.ContentId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    EngagementLib.recordDownload(userDownloads, caller, id);
    ContentLib.incrementDownload(contentState, id);
  };

  public query ({ caller }) func getDownloads() : async [EngagementTypes.DownloadEntry] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    EngagementLib.getDownloads(userDownloads, caller);
  };
};
