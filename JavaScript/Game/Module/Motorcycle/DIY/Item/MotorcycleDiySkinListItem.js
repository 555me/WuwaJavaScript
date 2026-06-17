"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiySkinListItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    MotorcycleDiyDefine_1 = require("../MotorcycleDiyDefine"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager");
class MotorcycleDiySkinListItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    Refresh(e, i, r) {
        var t = MotorcycleDiyDefine_1.outlookToSkinCustomlizeIconMap.get(e.OutlookType),
            t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t),
            o = MotorcycleDiyDefine_1.outlookToSkinCustomlizeNameMap.get(e.OutlookType),
            e = e.CanCustomizeNum;
        o && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), o), t && this.SetTextureByPath(t, this
                .GetTexture(0)), this.GetText(2)
            .SetText(e.toString()), this.RootItem?.SetAlpha(0 < e ? 1 : .5)
    }
}
exports.MotorcycleDiySkinListItem = MotorcycleDiySkinListItem;
//# sourceMappingURL=MotorcycleDiySkinListItem.js.map
