const mongoose = require("mongoose");

const settingSchema = new mongoose.Schema(
  {
    tnc: { type: String, default: "" },
    privacyPolicyLink: { type: String, default: "" },
    tax: { type: Number, default: 0 }, // tax in percentage

    googlePlayEnabled: { type: Boolean, default: false },
    googlePayIosEnabled: { type: Boolean, default: false },

    razorPayId: { type: String, default: "" },
    isRazorPay: { type: Boolean, default: false },
    razorpayIosEnabled: { type: Boolean, default: false },
    razorSecretKey: { type: String, default: "" },

    isStripePay: { type: Boolean, default: false },
    stripeIosEnabled: { type: Boolean, default: false },
    stripePublishableKey: { type: String, default: "" },
    stripeSecretKey: { type: String, default: "" },

    flutterWaveKey: { type: String, default: "" },
    isFlutterWave: { type: Boolean, default: false },
    flutterwaveIosEnabled: { type: Boolean, default: false },

    paystackAndroidEnabled: { type: Boolean, default: false },
    paystackIosEnabled: { type: Boolean, default: false },
    paystackPublicKey: { type: String, default: "PAYSTACK PUBLIC KEY" },
    paystackSecretKey: { type: String, default: "PAYSTACK SECRET KEY" },

    cashfreeAndroidEnabled: { type: Boolean, default: false },
    cashfreeIosEnabled: { type: Boolean, default: false },
    cashfreeClientId: { type: String, default: "CASHFREE CLIENT ID" },
    cashfreeClientSecret: { type: String, default: "CASHFREE CLIENT SECRET" },

    paypalAndroidEnabled: { type: Boolean, default: false },
    paypalIosEnabled: { type: Boolean, default: false },
    paypalClientId: { type: String, default: "PAYPAL CLIENT ID" },
    paypalSecretKey: { type: String, default: "PAYPAL SECRET KEY" },

    androidAppVersion: { type: String, default: "" },
    iosAppVersion: { type: String, default: "" },
    androidAppLink: { type: String, default: "" },
    iosAppLink: { type: String, default: "" },

    maintenanceMode: { type: Boolean, default: false },

    zegoEnabled: { type: Boolean, default: true },
    zegoAppId: { type: String, default: "ZEGO APP ID" },
    zegoAppSignIn: { type: String, default: "ZEGO APP SIGN IN" },
    zegoServerSecret: { type: String, default: "ZEGO SERVER SECRET" },

    livekitEnabled: { type: Boolean, default: false },
    livekitApiKey: { type: String, default: "" },
    livekitApiSecret: { type: String, default: "" },
    wsURL: { type: String, default: "" },

    currencySymbol: { type: String, default: "" },
    currencyName: { type: String, default: "" },

    // cashAfterService: { type: Boolean, default: false },

    commissionPercent: { type: Number, default: 10 },
    minWithdraw: { type: Number, default: 0 },

    firebaseKey: { type: Object, default: {} }, //firebase.json handle notification

    durationOfvideo: { type: Number, default: 0 }, //always be in seconds
    resendApiKey: { type: String, default: "" },
    openAIkey: { type: String, default: "" },

    companyEmail: { type: String, default: "" },
    companyContact: { type: String, default: "" },

    companyName: { type: String, default: "" },
    companyLogo: { type: String, default: "" },
    businessAddress: { type: String, default: "" },
    businessOverview: { type: String, default: "" },
    categories: [{ type: mongoose.Schema.Types.ObjectId, ref: "Service" }],
    customPages: [{ type: mongoose.Schema.Types.ObjectId, ref: "ContentPage" }],

    // companyEmail: { type: String, default: "" },
    // companyMobile: { type: String, default: "" },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model("Setting", settingSchema);
