import Debug "mo:core/Debug";

module {
  public type EnquiryId = Nat;

  public type Enquiry = {
    id : EnquiryId;
    name : Text;
    phone : Text;
    email : Text;
    company : Text;
    serviceRequired : Text;
    message : Text;
    timestamp : Int;
  };

  public type SubmitResult = { #ok : EnquiryId; #err : Text };
};
