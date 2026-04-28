"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRoleBdItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class PinballRoleBdItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.qOC = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture]
        ]
    }
    RefreshByBdId(e) {
        this.qOC = e, this.bl()
    }
    bl() {
        var e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleBdConfigById(this.qOC);
        e && (this.GetSprite(0).SetColor(UE.Color.FromHex(e.BgColor)), this.SetTextureByPath(e.Icon, this.GetTexture(1)))
    }
}
exports.PinballRoleBdItem = PinballRoleBdItem;
//# sourceMappingURL=PinballRoleBdItem.js.map