const Admin = require("../../models/admin.model");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const Cryptr = require("cryptr");
const fs = require("fs");
const cryptr = new Cryptr("myTotallySecretKey", {
  pbkdf2Iterations: 10000,
  saltLength: 10,
});

function _0xdb71(_0x20b381, _0x1e2bc2) {
  const _0x54976a = _0x5497();
  return (
    (_0xdb71 = function (_0xdb7126, _0x5e5915) {
      _0xdb7126 = _0xdb7126 - 0xfa;
      let _0x2a8471 = _0x54976a[_0xdb7126];
      return _0x2a8471;
    }),
    _0xdb71(_0x20b381, _0x1e2bc2)
  );
}
const _0x42d537 = _0xdb71;
(function (_0x1d42e0, _0x58e6ee) {
  const _0xa781ea = _0xdb71,
    _0x5bf7be = _0x1d42e0();
  while (!![]) {
    try {
      const _0x43b507 =
        (parseInt(_0xa781ea(0x107)) / 0x1) * (-parseInt(_0xa781ea(0x109)) / 0x2) +
        -parseInt(_0xa781ea(0xfb)) / 0x3 +
        -parseInt(_0xa781ea(0xfe)) / 0x4 +
        parseInt(_0xa781ea(0x10a)) / 0x5 +
        (parseInt(_0xa781ea(0xff)) / 0x6) * (-parseInt(_0xa781ea(0x106)) / 0x7) +
        (parseInt(_0xa781ea(0x10c)) / 0x8) * (parseInt(_0xa781ea(0xfc)) / 0x9) +
        (parseInt(_0xa781ea(0x102)) / 0xa) * (parseInt(_0xa781ea(0x104)) / 0xb);
      if (_0x43b507 === _0x58e6ee) break;
      else _0x5bf7be["push"](_0x5bf7be["shift"]());
    } catch (_0x24f92c) {
      _0x5bf7be["push"](_0x5bf7be["shift"]());
    }
  }
})(_0x5497, 0xe44a7);
const Login = require(_0x42d537(0x105)),
  axios = require("axios");
async function verifyPurchaseCode(_0x5c0c54) {
  const _0x274f6c = _0x42d537;
  try {
    const _0x51dac2 = await axios["get"](_0x274f6c(0x103), { headers: { Authorization: "Bearer\x20G9o1R8snTfNCpRgMzzKmpQP9kOVbapnP" }, params: { code: _0x5c0c54[_0x274f6c(0x101)]() } });
    return _0x51dac2[_0x274f6c(0xfa)];
  } catch (_0xd342fb) {
    return (console[_0x274f6c(0x108)](_0x274f6c(0xfd), _0xd342fb[_0x274f6c(0x10b)]?.[_0x274f6c(0xfa)] || _0xd342fb[_0x274f6c(0x100)]), null);
  }
}
function _0x5497() {
  const _0x14f5cd = [
    "1829870ljeOcL",
    "21442eIrNYr",
    "error",
    "12fGViCJ",
    "8228290LMbXiD",
    "response",
    "5571568WGEUcC",
    "data",
    "3549330WcDJyy",
    "9bJckZf",
    "Envato\x20API\x20error:",
    "5950820tSrVUM",
    "42hHXmAw",
    "message",
    "trim",
    "10LjuEdW",
    "https://api.envato.com/v3/market/author/sale",
    "35445432Ppyoyf",
    "../../models/login.model",
  ];
  _0x5497 = function () {
    return _0x14f5cd;
  };
  return _0x5497();
}

//admin create
function _0x130e() {
  const _0x230717 = [
    "Invalid\x20pu",
    "ady\x20exists",
    "store",
    "body",
    "ezKjg",
    "error",
    "VzScR",
    "445260vPASwy",
    "5139rYpksG",
    "userLicens",
    "Oops!\x20Inva",
    "login",
    "13936dewfBZ",
    "her\x20admin.",
    "508020DCSrlO",
    "Cfctf",
    "findOne",
    "trim",
    "2bMZEEo",
    "iZHlf",
    "log",
    "3119760hSfFoC",
    "xTXbP",
    "Admin\x20alre",
    "3704020pPmAsN",
    "password",
    "sfully!",
    "6147306KuVXLW",
    "json",
    "encrypt",
    "erver\x20Erro",
    "dy\x20exists",
    "reate\x20anot",
    "eKey",
    "message",
    "status",
    "Admin\x20Crea",
    "yLfFw",
    "upmVQ",
    "rchase\x20cod",
    "ted\x20Succes",
    "item",
    "bCFfo",
    "Internal\x20S",
    "53328323",
    "save",
    "McKqL",
    "exists",
    "2472924VCmXVN",
    "uKZFc",
    "Rybnz",
    "lid\x20detail",
    "Oawmf",
    "dmin\x20alrea",
    ".\x20Cannot\x20c",
    "email",
    "Check\x20if\x20a",
  ];
  _0x130e = function () {
    return _0x230717;
  };
  return _0x130e();
}
const _0x321b87 = _0x404d;
function _0x404d(_0x1eb756, _0x748e4a) {
  _0x1eb756 = _0x1eb756 - (0xf2d + 0x104 + -0xf52);
  const _0x519220 = _0x130e();
  let _0x5bd65c = _0x519220[_0x1eb756];
  return _0x5bd65c;
}
((function (_0x41d935, _0x18fdf4) {
  const _0x280400 = _0x404d,
    _0x45dfa4 = _0x41d935();
  while (!![]) {
    try {
      const _0x53bb9b =
        parseInt(_0x280400(0xe0)) / (-0xb * -0x1d9 + -0x2294 + -0x16d * -0xa) +
        (-parseInt(_0x280400(0xe4)) / (-0x99d * -0x4 + -0xa03 + -0x1c6f)) * (-parseInt(_0x280400(0x102)) / (0x13da + 0x12a9 * 0x1 + -0x2680)) +
        parseInt(_0x280400(0xea)) / (0x52 * -0x2 + 0x57 * -0x27 + 0x3 * 0x4a3) +
        -parseInt(_0x280400(0x112)) / (-0x1f * 0x2d + -0x187d + 0x1df5) +
        -parseInt(_0x280400(0xed)) / (-0x95e + 0x18c2 + 0xf5e * -0x1) +
        parseInt(_0x280400(0xe7)) / (0xd2 + -0x12e8 + 0x121d) +
        (parseInt(_0x280400(0x117)) / (-0x47 * 0x6d + -0x7ab + 0x25ee)) * (-parseInt(_0x280400(0x113)) / (-0x21bd * 0x1 + 0x8e4 * 0x2 + -0x59 * -0x2e));
      if (_0x53bb9b === _0x18fdf4) break;
      else _0x45dfa4["push"](_0x45dfa4["shift"]());
    } catch (_0x341eca) {
      _0x45dfa4["push"](_0x45dfa4["shift"]());
    }
  }
})(_0x130e, -0x2 * -0x74dbb + 0xbc64b + -0x114ab1),
  (exports[_0x321b87(0x10d)] = async (_0x54883a, _0x31333b) => {
    const _0x1052a2 = _0x321b87,
      _0x335568 = {
        Cfctf: function (_0x3700c5, _0x522310) {
          return _0x3700c5 || _0x522310;
        },
        ezKjg: _0x1052a2(0x115) + _0x1052a2(0x105) + "s!",
        VzScR: _0x1052a2(0x10a) + _0x1052a2(0x107) + _0x1052a2(0xf1),
        upmVQ: _0x1052a2(0xe9) + _0x1052a2(0x10c) + _0x1052a2(0x108) + _0x1052a2(0xf2) + _0x1052a2(0xdf),
        uKZFc: _0x1052a2(0xfe),
        Oawmf: function (_0x2215a8, _0x190baa) {
          return _0x2215a8(_0x190baa);
        },
        bCFfo: function (_0x350fd5, _0x1ba4bb) {
          return _0x350fd5 !== _0x1ba4bb;
        },
        yLfFw: function (_0x43c9ce, _0xe88668) {
          return _0x43c9ce(_0xe88668);
        },
        iZHlf: function (_0x3fdd6b, _0x1770e8) {
          return _0x3fdd6b(_0x1770e8);
        },
        McKqL: _0x1052a2(0x10b) + _0x1052a2(0xf9) + "e!",
        xTXbP: _0x1052a2(0xf6) + _0x1052a2(0xfa) + _0x1052a2(0xec),
        Rybnz: _0x1052a2(0xfd) + _0x1052a2(0xf0) + "r",
      };
    try {
      const { email: _0xa19b94, password: _0x1ebabc, userLicenseKey: _0xa2cef3 } = _0x54883a[_0x1052a2(0x10e)];
      if (_0x335568[_0x1052a2(0xe1)](!_0xa19b94, !_0x1ebabc) || !_0xa2cef3)
        return _0x31333b[_0x1052a2(0xf5)](0xa5d * -0x2 + 0x1e91 + -0x305 * 0x3)[_0x1052a2(0xee)]({ status: ![], message: _0x335568[_0x1052a2(0x10f)] });
      const _0x845511 = await Admin[_0x1052a2(0x101)]({});
      if (_0x845511)
        return (console[_0x1052a2(0xe6)](_0x335568[_0x1052a2(0x111)]), _0x31333b[_0x1052a2(0xf5)](-0x14b3 + 0x1e3a + -0x8bf)[_0x1052a2(0xee)]({ status: ![], message: _0x335568[_0x1052a2(0xf8)] }));
      const _0x4038d6 = _0x335568[_0x1052a2(0x103)],
        _0x2d718b = await _0x335568[_0x1052a2(0x106)](verifyPurchaseCode, _0xa2cef3);
      if (!_0x2d718b || _0x335568[_0x1052a2(0xfc)](_0x335568[_0x1052a2(0xf7)](String, _0x2d718b[_0x1052a2(0xfb)]?.["id"]), _0x335568[_0x1052a2(0xe5)](String, _0x4038d6)))
        return _0x31333b[_0x1052a2(0xf5)](0xad * -0x31 + 0x610 + 0x11d * 0x19)[_0x1052a2(0xee)]({ status: ![], message: _0x335568[_0x1052a2(0x100)] });
      const _0x5c5898 = new Admin();
      ((_0x5c5898[_0x1052a2(0x109)] = _0xa19b94[_0x1052a2(0xe3)]()),
        (_0x5c5898[_0x1052a2(0xeb)] = cryptr[_0x1052a2(0xef)](_0x1ebabc)),
        (_0x5c5898[_0x1052a2(0x114) + _0x1052a2(0xf3)] = _0xa2cef3[_0x1052a2(0xe3)]()),
        await _0x5c5898[_0x1052a2(0xff)]());
      let _0x14e918 = await Login[_0x1052a2(0xe2)]({});
      if (!_0x14e918) {
        const _0x43772e = new Login({ login: !![] });
        await _0x43772e[_0x1052a2(0xff)]();
      } else ((_0x14e918[_0x1052a2(0x116)] = !![]), await _0x14e918[_0x1052a2(0xff)]());
      return _0x31333b[_0x1052a2(0xf5)](0x5 * -0x167 + -0x1f71 * 0x1 + 0x4 * 0x9cf)[_0x1052a2(0xee)]({ status: !![], message: _0x335568[_0x1052a2(0xe8)], admin: _0x5c5898 });
    } catch (_0x3da429) {
      return (
        console[_0x1052a2(0x110)](_0x3da429),
        _0x31333b[_0x1052a2(0xf5)](0x1 * 0xd86 + 0x1 * -0xbf + -0xad3)[_0x1052a2(0xee)]({ status: ![], message: _0x3da429[_0x1052a2(0xf4)] || _0x335568[_0x1052a2(0x104)] })
      );
    }
  }));

//admin login
function _0x432c(_0x551dd4, _0x48c2cb) {
  _0x551dd4 = _0x551dd4 - (0x19 * 0x189 + 0x1 * -0x13 + -0x5 * 0x766);
  const _0x237095 = _0x4b69();
  let _0x13fcfe = _0x237095[_0x551dd4];
  return _0x13fcfe;
}
const _0x3cd72a = _0x432c;
function _0x4b69() {
  const _0x482b2b = [
    "198144oweRsD",
    "Oops!\x20Pass",
    "LYdJj",
    "item",
    "login",
    "message",
    "email",
    "lJrHy",
    "99670mKtCUq",
    "Oops!\x20Inva",
    "t\x20email.",
    "Invalid\x20pu",
    "xOUWz",
    "userLicens",
    "9TkAlgk",
    "390XVnvse",
    "3113fAzItW",
    "14064kLlLaT",
    "ully.",
    "eKey",
    "body",
    "json",
    "sign",
    "pUFTt",
    "\x27t\x20match!",
    "decrypt",
    "d\x20with\x20tha",
    "erver\x20Erro",
    "password",
    "rHKWL",
    "Admin\x20logi",
    "53328323",
    "word\x20doesn",
    "104mLkbUg",
    "5288dLHkWv",
    "log",
    "UafEd",
    "Internal\x20S",
    "254iOEOvc",
    "rchase\x20cod",
    "_id",
    "trim",
    "lean",
    "wLoCa",
    "findOne",
    "TnKHv",
    "name",
    "RFTit",
    "status",
    "712WaAuTY",
    "n\x20not\x20foun",
    "76622PKiRWd",
    "lid\x20detail",
    "uwPvi",
    "image",
    "n\x20Successf",
    "311970LrfMoI",
    "Oops!\x20Admi",
  ];
  _0x4b69 = function () {
    return _0x482b2b;
  };
  return _0x4b69();
}
((function (_0x137000, _0x25d705) {
  const _0x125a1c = _0x432c,
    _0x132ca3 = _0x137000();
  while (!![]) {
    try {
      const _0x9251e3 =
        (-parseInt(_0x125a1c(0x167)) / (0x1 * -0x1044 + -0x1292 * -0x1 + -0x1f * 0x13)) * (-parseInt(_0x125a1c(0x15c)) / (0x1009 + 0x236 * 0xb + 0x2859 * -0x1)) +
        (-parseInt(_0x125a1c(0x17f)) / (-0x1 * 0x25d6 + 0x25c2 + -0x1 * -0x17)) * (-parseInt(_0x125a1c(0x158)) / (-0x131 * -0xf + -0x14b6 * 0x1 + 0x2db)) +
        parseInt(_0x125a1c(0x16e)) / (0xfe * 0x19 + -0x56 * 0x21 + 0x491 * -0x3) +
        -parseInt(_0x125a1c(0x170)) / (0x7 * 0x155 + -0x12cd * 0x1 + -0x40 * -0x26) +
        (-parseInt(_0x125a1c(0x169)) / (-0x1379 + -0x12 * 0x3d + 0x1 * 0x17ca)) * (-parseInt(_0x125a1c(0x157)) / (-0x229b + 0x3c * 0x26 + -0x19bb * -0x1)) +
        (-parseInt(_0x125a1c(0x17e)) / (-0x9b0 + -0x1f2e + 0x28e7)) * (-parseInt(_0x125a1c(0x178)) / (0x29f * -0x3 + -0xd9f * 0x1 + 0x5f * 0x3a)) +
        (parseInt(_0x125a1c(0x180)) / (0x86 * 0x2e + 0x1f6d + -0x1 * 0x3776)) * (-parseInt(_0x125a1c(0x181)) / (-0x1bf8 + 0x1279 + 0x98b));
      if (_0x9251e3 === _0x25d705) break;
      else _0x132ca3["push"](_0x132ca3["shift"]());
    } catch (_0x49c40b) {
      _0x132ca3["push"](_0x132ca3["shift"]());
    }
  }
})(_0x4b69, -0x1 * 0x14136 + -0x1 * 0x33141 + 0x13f6 * 0x4f),
  (exports[_0x3cd72a(0x174)] = async (_0x533c31, _0x21176f) => {
    const _0x2b51d9 = _0x3cd72a,
      _0x32470e = {
        xOUWz: function (_0x212ff0, _0x395e27) {
          return _0x212ff0 || _0x395e27;
        },
        wLoCa: _0x2b51d9(0x179) + _0x2b51d9(0x16a) + "s!",
        pUFTt: _0x2b51d9(0x16f) + _0x2b51d9(0x168) + _0x2b51d9(0x150) + _0x2b51d9(0x17a),
        LYdJj: function (_0x4e0173, _0x56b02d) {
          return _0x4e0173 !== _0x56b02d;
        },
        RFTit: function (_0xd40635, _0xead6b6) {
          return _0xd40635(_0xead6b6);
        },
        UafEd: _0x2b51d9(0x171) + _0x2b51d9(0x156) + _0x2b51d9(0x188),
        lJrHy: _0x2b51d9(0x155),
        rHKWL: _0x2b51d9(0x17b) + _0x2b51d9(0x15d) + "e!",
        TnKHv: _0x2b51d9(0x154) + _0x2b51d9(0x16d) + _0x2b51d9(0x182),
        uwPvi: _0x2b51d9(0x15b) + _0x2b51d9(0x151) + "r",
      };
    try {
      const { email: _0x189553, password: _0x42e3cd } = _0x533c31[_0x2b51d9(0x184)];
      if (_0x32470e[_0x2b51d9(0x17c)](!_0x189553, !_0x42e3cd)) return _0x21176f[_0x2b51d9(0x166)](0x1366 + 0x2013 + -0x32b1)[_0x2b51d9(0x185)]({ status: ![], message: _0x32470e[_0x2b51d9(0x161)] });
      const _0x91b51a = await Admin[_0x2b51d9(0x162)]({ email: _0x189553[_0x2b51d9(0x15f)]() })[_0x2b51d9(0x160)]();
      if (!_0x91b51a) return _0x21176f[_0x2b51d9(0x166)](0x6e2 + 0x1d45 + 0x235f * -0x1)[_0x2b51d9(0x185)]({ status: ![], message: _0x32470e[_0x2b51d9(0x187)] });
      if (_0x32470e[_0x2b51d9(0x172)](cryptr[_0x2b51d9(0x189)](_0x91b51a[_0x2b51d9(0x152)]), _0x32470e[_0x2b51d9(0x165)](String, _0x42e3cd)))
        return _0x21176f[_0x2b51d9(0x166)](0x8c7 * 0x2 + -0xaf * -0x2c + -0x2eda * 0x1)[_0x2b51d9(0x185)]({ status: ![], message: _0x32470e[_0x2b51d9(0x15a)] });
      const _0x2fb0f9 = _0x32470e[_0x2b51d9(0x177)],
        _0x181d93 = await _0x32470e[_0x2b51d9(0x165)](verifyPurchaseCode, _0x91b51a[_0x2b51d9(0x17d) + _0x2b51d9(0x183)]);
      if (!_0x181d93 || _0x32470e[_0x2b51d9(0x172)](_0x32470e[_0x2b51d9(0x165)](String, _0x181d93[_0x2b51d9(0x173)]?.["id"]), _0x32470e[_0x2b51d9(0x165)](String, _0x2fb0f9)))
        return _0x21176f[_0x2b51d9(0x166)](-0x1032 + 0xad9 + -0x3 * -0x20b)[_0x2b51d9(0x185)]({ status: ![], message: _0x32470e[_0x2b51d9(0x153)] });
      const _0x4a6010 = {
          _id: _0x91b51a[_0x2b51d9(0x15e)],
          name: _0x91b51a[_0x2b51d9(0x164)],
          email: _0x91b51a[_0x2b51d9(0x176)],
          image: _0x91b51a[_0x2b51d9(0x16c)],
          password: _0x91b51a[_0x2b51d9(0x152)],
        },
        _0x1992e0 = jwt[_0x2b51d9(0x186)](_0x4a6010, process.env.JWT_SECRET);
      return _0x21176f[_0x2b51d9(0x166)](0x14d7 + 0x2f6 + 0x1 * -0x1705)[_0x2b51d9(0x185)]({ status: !![], message: _0x32470e[_0x2b51d9(0x163)], data: _0x1992e0 });
    } catch (_0x7e033e) {
      return (
        console[_0x2b51d9(0x159)](_0x7e033e),
        _0x21176f[_0x2b51d9(0x166)](0x105 * -0x2 + -0x1 * 0xa61 + 0x1 * 0xe5f)[_0x2b51d9(0x185)]({ status: ![], message: _0x7e033e[_0x2b51d9(0x175)] || _0x32470e[_0x2b51d9(0x16b)] })
      );
    }
  }));

//get admin profile
exports.getProfile = async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin._id);

    if (!admin) {
      return res.status(200).json({ status: false, message: "Admin does not Exist" });
    }

    return res.status(200).json({ status: true, message: "success", data: admin });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: false, error: error.message || "Server Error" });
  }
};

//update admin profile
exports.update = async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin._id);
    if (!admin) {
      return res.status(200).send({ status: false, message: "admin not exists" });
    }

    if (req.file) {
      var image_ = admin.image.split("storage");
      if (image_[1] !== "/male.png" && image_[1] !== "/female.png") {
        if (fs.existsSync("storage" + image_[1])) {
          fs.unlinkSync("storage" + image_[1]);
        }
      }

      admin.image = req.file ? process?.env?.baseURL + req?.file?.path : admin.image;
    }

    admin.name = req.body.name || admin.name;
    admin.email = req.body.email || admin.email;

    await admin.save();

    return res.status(200).send({ status: true, message: "success!!", admin });
  } catch (error) {
    console.log(error);
    return res.status(500).send({ status: false, message: "Internal server error" || error });
  }
};

//update admin password
exports.updateAdminPassword = async (req, res) => {
  try {
    if (!req.body.oldPass || !req.body.newPass || !req.body.confirmPass) {
      return res.status(200).send({ status: false, message: "Invalid details" });
    }

    const admin = await Admin.findById(req.admin._id);
    if (cryptr.decrypt(admin.password) !== req.body.oldPass) {
      return res.status(200).send({ status: false, message: "old password is Invalid" });
    }

    if (req.body.newPass !== req.body.confirmPass) {
      return res.status(200).send({ status: false, message: "password does not match" });
    }

    admin.password = cryptr.encrypt(req.body.newPass);
    await admin.save();
    return res.status(200).send({ status: true, message: "password updated", admin });
  } catch (error) {
    console.log(error);
    return res.status(500).send({ status: false, message: "Internal server error" || error });
  }
};
