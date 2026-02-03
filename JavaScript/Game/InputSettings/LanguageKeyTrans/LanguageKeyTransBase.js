"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LanguageKeyTransBase = void 0;
const StringUtils_1 = require("../../../Core/Utils/StringUtils");
class LanguageKeyTransBase {
    constructor() {
        this.Efg = new Map, this.Ifg = new Map
    }
    InitPcKeysByConfig(t) {
        var e = this.GetOtherPcKey(t);
        StringUtils_1.StringUtils.IsBlank(e) || (this.Efg.set(t.KeyName, e), this.Ifg.set(e, t.KeyName))
    }
    GetNormalToOtherPcKeysMap(t) {
        var e = this.Efg.get(t);
        return e || t
    }
    GetOtherToNormalPcKeysMap(t) {
        var e = this.Ifg.get(t);
        return e || t
    }
}
exports.LanguageKeyTransBase = LanguageKeyTransBase;
//# sourceMappingURL=LanguageKeyTransBase.js.map