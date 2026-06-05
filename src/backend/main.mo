import EnquiriesMixin "mixins/enquiries-api";
import Types "types/enquiries";

actor {
  let enquiriesState = { var items : [Types.Enquiry] = []; var nextId : Nat = 0 };
  include EnquiriesMixin(enquiriesState);
};

