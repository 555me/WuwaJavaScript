"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopSelectTargetHintItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class RoleDevelopSelectTargetHintItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    Refresh(e, t, r) {
        var i = this.GetTexture(0),
            s = this.GetText(1);
        this.SetTextureShowUntilLoaded(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e
            .IconKey), i), LguiUtil_1.LguiUtil.SetLocalTextNew(s, e.DescKey)
    }
}
exports.RoleDevelopSelectTargetHintItem = RoleDevelopSelectTargetHintItem;
//# sourceMappingURL=RoleDevelopSelectTargetHintItem.js.map
