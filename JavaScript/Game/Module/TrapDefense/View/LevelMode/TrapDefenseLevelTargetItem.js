"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseLevelTargetItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class TrapDefenseLevelTargetItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ItemData = void 0, this.ClickCallBack = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIItem]
        ]
    }
    Refresh(e) {
        this.ItemData = e, this.GetText(0)
            ?.SetText(e.TargetStar.toString());
        var r = this.GetTexture(1),
            t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e.Info.IconKey),
            t = (this.SetTextureByPath(t, r), this.GetText(2));
        LguiUtil_1.LguiUtil.SetLocalTextNew(t, e.Info.NameKey, e.TargetValue), this.GetItem(3)
            ?.SetUIActive(e.IsFinish)
    }
}
exports.TrapDefenseLevelTargetItem = TrapDefenseLevelTargetItem;
//# sourceMappingURL=TrapDefenseLevelTargetItem.js.map
