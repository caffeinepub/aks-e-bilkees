import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Storage "mo:caffeineai-object-storage/Storage";
import ProfileTypes "../types/profile";
import Common "../types/common";

module {
  public type State = Map.Map<Common.UserId, ProfileTypes.UserProfile>;

  public func getProfile(
    state : State,
    userId : Common.UserId,
  ) : ?ProfileTypes.UserProfile {
    state.get(userId);
  };

  public func saveProfile(
    state : State,
    userId : Common.UserId,
    name : Text,
  ) : () {
    let existing = state.get(userId);
    let profileImage = switch (existing) {
      case (?p) { p.profileImageBlob };
      case null { null };
    };
    state.add(userId, { name; profileImageBlob = profileImage });
  };

  public func saveProfileImage(
    state : State,
    userId : Common.UserId,
    blob : Storage.ExternalBlob,
  ) : () {
    let existing = state.get(userId);
    switch (existing) {
      case (?p) {
        state.add(userId, { p with profileImageBlob = ?blob });
      };
      case null {
        // Cannot set image without profile — no-op
      };
    };
  };
};
