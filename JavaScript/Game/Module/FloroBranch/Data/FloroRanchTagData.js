"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchTagData = void 0;
const MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager");
class FloroRanchTagData {
    constructor() {
        this.d6o = 0, this.TRu = void 0
    }
    SetTagId(t) {
        t !== this.d6o && (this.d6o = t, this.TRu = ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchTagConfig(this.d6o))
    }
    get TagId() {
        return this.d6o
    }
    get Desc() {
        var t;
        return this.TRu && (t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(this.TRu.Name)) ? StringUtils_1.StringUtils.Format(t, ...this.TRu.NameParam) : ""
    }
}
exports.FloroRanchTagData = FloroRanchTagData;
//# sourceMappingURL=FloroRanchTagData.js.map