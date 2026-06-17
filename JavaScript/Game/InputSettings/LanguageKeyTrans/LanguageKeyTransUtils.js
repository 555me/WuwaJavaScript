"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LanguageKeyTransUtils = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager");
DefaultLanguageKeyTrans_1 = require("./DefaultLanguageKeyTrans");
FrenchLanguageKeyTrans_1 = require("./FrenchLanguageKeyTrans");
ThaiLanguageKeyTrans_1 = require("./ThaiLanguageKeyTrans");
class LanguageKeyTransUtils
{

    static bfg()
    {

        this.Rfg.set("Default", new DefaultLanguageKeyTrans_1.DefaultLanguageKeyTrans);
        this.Rfg.set("French", new FrenchLanguageKeyTrans_1.FrenchLanguageKeyTrans);
        this.Rfg.set("Thai", new ThaiLanguageKeyTrans_1.ThaiLanguageKeyTrans)
    }
    static Lfg()
    {

        for (const e of ConfigManager_1.ConfigManager.InputSettingsConfig.GetPcKeyConfigList())
            for (const a of this.Rfg.values()) a.InitPcKeysByConfig(e)
    }
    static Initialize()
    {

        this.bfg();
        this.Lfg()
    }
    static GetKeyTrans(e)
    {

        e = this.Rfg.get(e);
        return e || this.Rfg.get("Default")
    }
}(exports.LanguageKeyTransUtils = LanguageKeyTransUtils).Rfg = new Map;
//# sourceMappingURL=LanguageKeyTransUtils.js.map
