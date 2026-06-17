"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballMonsterRiskTypeTitleItem = exports.PinballMonsterRiskTypeTitleGridData = void 0;
const UE = require("ue"),
    SyncGridProxyAbstract_1 = require("../../../../../Util/Grid/SyncGridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class PinballMonsterRiskTypeTitleGridData {
    constructor(t) {
        this.Data = t
    }
    GetTemplateIndex() {
        return 0
    }
    CreateProxy() {
        return new PinballMonsterRiskTypeTitleItem
    }
}
exports.PinballMonsterRiskTypeTitleGridData = PinballMonsterRiskTypeTitleGridData;
class PinballMonsterRiskTypeTitleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UIText]
        ]
    }
    Refresh(t) {
        this.Data = t, this.SetSpriteByPath(t.Icon2, this.GetSprite(1), !1);
        var e = UE.Color.FromHex(t.TitleColor),
            i = UE.Color.FromHex(t.TitleOutlineColor),
            r = this.GetText(2);
        LguiUtil_1.LguiUtil.SetLocalTextNew(r, t.Name), r.SetColor(e), r.SetFontOutlineColor(i), this.GetSprite(
                0)
            .SetColor(e)
    }
}
exports.PinballMonsterRiskTypeTitleItem = PinballMonsterRiskTypeTitleItem;
//# sourceMappingURL=PinballMonsterRiskTypeTitleItem.js.map
