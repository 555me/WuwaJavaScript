"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MoonTogetherRoleItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class MoonTogetherRoleItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIText]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .SetToggleState(1), this.GetItem(3)
            ?.SetUIActive(!1)
    }
    RefreshRoleInfo(e) {
        var a;
        e <= 0 ? (this.GetTexture(1)
            ?.SetUIActive(!0), this.GetTexture(2)
            ?.SetUIActive(!1)) : (this.GetTexture(1)
            ?.SetUIActive(!1), this.GetTexture(2)
            ?.SetUIActive(!0), e = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e)
            .GetRoleSkinId(), a = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e)
            .RoleHeadIconCircle, this.SetRoleSkinIcon(a, this.GetTexture(2), e, void 0, () => {
                this.GetTexture(2)
                    ?.SetUIActive(!0)
            }))
    }
}
exports.MoonTogetherRoleItem = MoonTogetherRoleItem;
//# sourceMappingURL=MoonTogetherRoleItem.js.map
