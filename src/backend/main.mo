import Map "mo:core/Map";
import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import ObjectStorage "mo:caffeineai-object-storage/Mixin";
import ContentTypes "types/content";
import FaqTypes "types/faq";
import Common "types/common";
import ProfileLib "lib/profile";
import ContentLib "lib/content";
import EngagementLib "lib/engagement";
import FaqLib "lib/faq";
import ProfileMixin "mixins/profile-api";
import ContentMixin "mixins/content-api";
import EngagementMixin "mixins/engagement-api";
import FaqMixin "mixins/faq-api";



actor {
  // Authorization state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Object storage infrastructure
  include ObjectStorage();

  // Profile state
  let userProfiles : ProfileLib.State = Map.empty();

  // Content state
  let contentItems : Map.Map<Common.ContentId, ContentTypes.Content> = Map.empty();
  let contentNextId = List.singleton<Nat>(0);
  let contentState : ContentLib.State = {
    contents = contentItems;
    nextId = contentNextId;
  };

  // Engagement state
  let userLikes : EngagementLib.LikesState = Map.empty();
  let userHistory : EngagementLib.HistoryState = Map.empty();
  let userDownloads : EngagementLib.DownloadsState = Map.empty();

  // FAQ state
  let faqItems : Map.Map<Common.FaqId, FaqTypes.FaqItem> = Map.empty();
  let faqNextId = List.singleton<Nat>(0);
  let faqState : FaqLib.State = {
    items = faqItems;
    nextId = faqNextId;
  };

  // Include domain mixins
  include ProfileMixin(accessControlState, userProfiles);
  include ContentMixin(accessControlState, contentState);
  include EngagementMixin(accessControlState, contentState, userLikes, userHistory, userDownloads);
  include FaqMixin(accessControlState, faqState);
};
