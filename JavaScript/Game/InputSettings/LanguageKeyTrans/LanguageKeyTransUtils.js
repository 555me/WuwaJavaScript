"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LanguageKeyTransUtils = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager"),
    DefaultLanguageKeyTrans_1 = require("./DefaultLanguageKeyTrans"),
    FrenchLanguageKeyTrans_1 = require("./FrenchLanguageKeyTrans"),
    ThaiLanguageKeyTrans_1 = require("./ThaiLanguageKeyTrans");
class LanguageKeyTransUtils {
    static QYf() {
        this.KYf.set("Default", new DefaultLanguageKeyTrans_1.DefaultLanguageKeyTrans), this.KYf.set("French", new FrenchLanguageKeyTrans_1.FrenchLanguageKeyTrans), this.KYf.set("Thai", new ThaiLanguageKeyTrans_1.ThaiLanguageKeyTrans)
    }
    static XYf() {
        for (const e of ConfigManager_1.ConfigManager.InputSettingsConfig.GetPcKeyConfigList())
            for (const a of this.KYf.values()) a.InitPcKeysByConfig(e)
    }
    static Initialize() {
        this.QYf(), this.XYf()
    }
    static GetKeyTrans(e) {
        e = this.KYf.get(e);
        return e || this.KYf.get("Default")
    }
}(exports.LanguageKeyTransUtils = LanguageKeyTransUtils).KYf = new Map;
//# sourceMappingURL=LanguageKeyTransUtils.js.map