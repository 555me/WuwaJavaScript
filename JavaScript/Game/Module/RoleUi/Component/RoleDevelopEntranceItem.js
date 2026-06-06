"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopEntranceItem = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    RoleUtils_1 = require("../RoleUtils");
class RoleDevelopEntranceItem extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.d1o = void 0, this.LPd = () => {
            var e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId || this.d1o.GetCurSelectRoleId();
            ControllerHolder_1.ControllerHolder.RoleController.OpenRoleDevelopView(e)
        }, this.d1o = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.LPd]
        ]
    }
    RefreshView() {
        var e = ModelManager_1.ModelManager.FunctionModel.IsOpen(10097) ?? !1,
            r = this.d1o.GetCurSelectRoleId(),
            t = "RoleAttributeTabView" === this.d1o.GetCurSelectTabName();
        e && t && !RoleUtils_1.RoleUtils.IsTrialRole(r) ? (this.RootItem.SetUIActive(!0), e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId, t = this.GetTexture(1), r = this.GetTexture(2), e ? (r.SetUIActive(!0), t.SetUIActive(!1), this.SetTextureShowUntilLoaded(ModelManager_1.ModelManager.RoleDevelopModel.GetDevelopRoleSmallIconPath(), r)) : (r.SetUIActive(!1), t.SetUIActive(!0))) : this.RootItem.SetUIActive(!1)
    }
}
exports.RoleDevelopEntranceItem = RoleDevelopEntranceItem;
//# sourceMappingURL=RoleDevelopEntranceItem.js.map