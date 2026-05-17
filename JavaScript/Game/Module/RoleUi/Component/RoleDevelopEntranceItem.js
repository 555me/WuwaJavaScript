"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopEntranceItem = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class RoleDevelopEntranceItem extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.d1o = void 0, this.LPd = () => {
            var e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId ?? this.d1o.GetCurSelectRoleId();
            ControllerHolder_1.ControllerHolder.RoleController.OpenRoleDevelopView(e)
        }, this.yQf = () => {
            ControllerHolder_1.ControllerHolder.RoleController.OpenRoleDevelopView(this.d1o.GetCurSelectRoleId())
        }, this.d1o = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.LPd],
            [2, this.yQf]
        ]
    }
    RefreshView() {
        var e = ModelManager_1.ModelManager.FunctionModel.IsOpen(10097) ?? !1,
            r = "RoleAttributeTabView" === this.d1o.GetCurSelectTabName();
        e && r ? (this.RootItem.SetUIActive(!0), e = this.GetTexture(1), this.SetTextureShowUntilLoaded(ModelManager_1.ModelManager.RoleDevelopModel.GetDevelopRoleCircleIconPath(), e)) : this.RootItem.SetUIActive(!1)
    }
}
exports.RoleDevelopEntranceItem = RoleDevelopEntranceItem;
//# sourceMappingURL=RoleDevelopEntranceItem.js.map