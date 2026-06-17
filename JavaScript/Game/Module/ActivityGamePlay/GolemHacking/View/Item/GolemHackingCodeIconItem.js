"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GolemHackingCodeIconItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    resourceIdMap = new Map([
        [0, "SP_GolemHackingArrowLevel1"],
        [1, "SP_GolemHackingArrowLevel2"],
        [2, "SP_GolemHackingArrowLevel3"],
        [3, "SP_GolemHackingArrowLevel4"]
    ]);
class GolemHackingCodeIconItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.fT = UE.Color.FromHex("DFFF5E"), this.Ncp = UE.Color.FromHex("0B4F2E"), this
            .Vcp = UE.Color.FromHex("9C1414")
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
    Refresh(e, r, t) {
        t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(resourceIdMap.get(t) ?? "");
        this.SetSpriteByPath(t, this.GetSprite(0), !1), this.UpdateState(e)
    }
    UpdateState(e) {
        0 === e ? this.GetSprite(0)
            ?.SetColor(this.fT) : 1 === e ? this.GetSprite(0)
            ?.SetColor(this.Ncp) : this.GetSprite(0)
            ?.SetColor(this.Vcp)
    }
}
exports.GolemHackingCodeIconItem = GolemHackingCodeIconItem;
//# sourceMappingURL=GolemHackingCodeIconItem.js.map
