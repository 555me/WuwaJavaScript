"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopTabItem = exports.RoleDevelopTabItemData = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    SyncGridProxyAbstract_1 = require("../../../Util/Grid/SyncGridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleDevelopTagItem_1 = require("./RoleDevelopTagItem");
class RoleDevelopTabItemData {
    constructor(t, e, i) {
        this.Data = t, this.G8e = e, this.Bpt = i, this.GetTemplateIndex = () => 1, this.CreateProxy = () => {
            var t = new RoleDevelopTabItem;
            return t.BindOnToggleFunc(this.G8e), t.BindCanToggleExecuteChange(this.Bpt), t
        }
    }
}
exports.RoleDevelopTabItemData = RoleDevelopTabItemData;
class RoleDevelopTabItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.q8e = 0, this.H5e = void 0, this.G8e = void 0, this.W5e = void 0, this.oTd =
            void 0, this.A5e = () => !this.W5e || this.W5e(this.q8e), this.N8e = t => {
                1 === t && this.G8e(this.q8e, this.H5e)
            }, this.wwc = () => {
                ControllerHolder_1.ControllerHolder.RoleController.OpenRoleDevelopSelectTargetView(1)
            }, this.vt0 = () => {
                ControllerHolder_1.ControllerHolder.RoleController.OpenRoleDevelopSelectTargetView(1,
                    ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.N8e],
            [6, this.wwc],
            [7, this.vt0]
        ]
    }
    OnStart() {
        this.H5e = this.GetExtendToggle(0), this.H5e?.CanExecuteChange.Bind(this.A5e)
    }
    BindOnToggleFunc(t) {
        this.G8e = t
    }
    BindCanToggleExecuteChange(t) {
        this.W5e = t
    }
    Refresh(t) {
        this.q8e = t.TypeId, this.H5e.SetToggleState(0, !1), this.Og()
    }
    Og() {
        var t = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId,
            e = 0 < t;
        this.GetTexture(1)
            .SetUIActive(e), this.GetTexture(3)
            .SetUIActive(!e), this.GetButton(6)
            .RootUIComp.SetUIActive(!e), this.GetButton(7)
            .RootUIComp.SetUIActive(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4),
                "RoleProject_Target"), e ? (e = ModelManager_1.ModelManager.RoleDevelopModel.GetRoleDevelopData(
                    t), this.GetText(5)
                .SetText(e.GetDevelopRoleData()
                    .GetName()), this.yt0(e.GetHotRoleTag()), this.SetRoleIcon(e.GetDevelopRoleData()
                    .GetRoleIconPath(), this.GetTexture(1), t)) : (LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(5), "RoleProject_NoneTarget"), this.yt0(3))
    }
    yt0(t) {
        this.oTd = new RoleDevelopTagItem_1.RoleDevelopTagItem, this.oTd.CreateByActorAsync(this.GetItem(2)
                .GetOwner())
            .then(() => {
                this.oTd.RefreshByData(t)
            })
    }
    SetSelectToggle(t = 1) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(t, !1, !1, !0), this.G8e(this.q8e, this.H5e)
    }
    GetButtonItem() {
        return this.GetExtendToggle(0)
            ?.RootUIComp
    }
}
exports.RoleDevelopTabItem = RoleDevelopTabItem;
//# sourceMappingURL=RoleDevelopTabItem.js.map
