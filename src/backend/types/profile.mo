import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type UserProfile = {
    name : Text;
    profileImageBlob : ?Storage.ExternalBlob;
  };
};
