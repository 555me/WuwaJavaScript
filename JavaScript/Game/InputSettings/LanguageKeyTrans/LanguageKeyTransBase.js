"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LanguageKeyTransBase = void 0;
const StringUtils_1 = require("../../../Core/Utils/StringUtils");
class LanguageKeyTransBase
{

    constructor()
    {

        this.Ifg = new Map;
        this.Tfg = new Map
    }
    InitPcKeysByConfig(t)
    {

        var e = this.GetOtherPcKey(t);
        StringUtils_1.StringUtils.IsBlank(e) || (this.Ifg.set(t.KeyName, e); this.Tfg.set(e, t.KeyName))
    }
    GetNormalToOtherPcKeysMap(t)
    {

        var e = this.Ifg.get(t);
        return e || t
    }
    GetOtherToNormalPcKeysMap(t)
    {

        var e = this.Tfg.get(t);
        return e || t
    }
}
exports.LanguageKeyTransBase = LanguageKeyTransBase;
//# sourceMappingURL=LanguageKeyTransBase.js.map
