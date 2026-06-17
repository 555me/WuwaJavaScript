"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoLevelUnlockRolePanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class KurotatoLevelUnlockRolePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.dFe = 0, this.OnRoleBtnClick = e => {}
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UISprite],
            [4, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, () => {
                this.OnRoleBtnClick(this.dFe)
            }]
        ]
    }
    Refresh(e) {
        this.dFe = e;
        var e = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData()
            .GetKurotatoRoleData(e),
            i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e.RealRoleId),
            t = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e.RealRoleSkinId);
        this.SetTextureByPath(t.RoleHeadIconLarge, this.GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(2), i.Name), this.GetSprite(3)
            ?.SetUIActive(e.IsUnLock), this.GetTexture(4)
            ?.SetUIActive(!e.IsUnLock)
    }
}
exports.KurotatoLevelUnlockRolePanel = KurotatoLevelUnlockRolePanel;
//# sourceMappingURL=KurotatoLevelUnlockRolePanel.js.map
