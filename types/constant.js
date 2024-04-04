exports.DOCTOR_PAYMENT_TYPE = {
  BANK: 1,
  CASH: 2,
  UPI: 3,
};

exports.DOCTOR_TYPE = {
  online: 1,
  clinic: 2,
  both: 3,
};

exports.DOCTOR_REQUEST_STATUS = {
  PENDING: 1,
  ACCEPTED: 2,
  REJECTED: 3,
};

exports.BANNER_TYPE = {
  SERVICE: 1,
  URL: 2,
};

exports.NOTIFICATION_TYPE = {
  USER: 1,
  DOCTOR: 2,

};

exports.COMPLAIN_TYPE = {
  PENDING: 1,
  SOLVED: 2,
};
exports.COMPLAIN_PERSON = {
  DOCTOR: 1,
  USER: 2,
};

exports.TRANSACTION_STATUS = {
  PENDING: 1,
  PAID: 2,
};

exports.PAYMENT_STATUS = {
  PENDING: 1,
  PAID: 2,
};

exports.APPOINTMENT_STATUS = {
  PENDING: 1,
  CONFIRM: 2,
  COMPLETE: 3,
  CANCEL: 4,
};

exports.LOGIN_TYPE = {
  EMAIL_PASSWORD: 1,
  GOOGLE: 2,
  MOBILE: 3, // OTP LOGIN
};

exports.PAYMENT_GATEWAY = {
  razorPay: 1,
  stripe: 2,
  flutter: 3,
  payAfterService:4
};

exports.CANCEL_BY = {
  admin:1,
  patient:2,
  doctor:3
}