"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoLevelHistoryRolePanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class KurotatoLevelHistoryRolePanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UIText]
        ]
    }
    Refresh(e) {
        var i = 0 === e;
        this.GetItem(0)
            ?.SetUIActive(i), this.GetItem(1)
            ?.SetUIActive(!i), i || (i = ActivityControllerHolder_1.ActivityControllerHolder
                .KurotatoActivityController.GetActivityData()
                .GetKurotatoRoleData(e), e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i
                    .RealRoleId), i = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(i
                    .RealRoleSkinId), this.SetTextureByPath(i.FormationRoleCard, this.GetTexture(2)), LguiUtil_1
                .LguiUtil.SetLocalTextNew(this.GetText(3), e.Name))
    }
}
exports.KurotatoLevelHistoryRolePanel = KurotatoLevelHistoryRolePanel;
//# sourceMappingURL=KurotatoLevelHistoryRolePanel.js.map
