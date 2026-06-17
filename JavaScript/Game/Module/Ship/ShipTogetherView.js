"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ShipTogetherView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    RoleDefine_1 = require("../RoleUi/RoleDefine"),
    LoopScrollView_1 = require("../Util/ScrollView/LoopScrollView"),
    ShipTogetherRoleItem_1 = require("./ShipTogetherRoleItem");
class ShipTogetherView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Flo = void 0, this.ebl = void 0, this.I2i = () => {
            var e = new ShipTogetherRoleItem_1.ShipTogetherRoleItem;
            return e.BindOnClickToggleCallBack(this.tbl), e
        }, this.tbl = (e, o) => {
            this.ebl !== e && this.ebl?.SetToggleState(0), this.ebl = e, ModelManager_1.ModelManager
                .ShipTogetherModel.CurrentSelectTogetherRoleId = o
        }, this.L3e = () => {
            -1 !== ModelManager_1.ModelManager.ShipTogetherModel.CurrentSelectTogetherRoleId ? EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.OnChangeRideSharingPassenger, ModelManager_1
                    .ModelManager.ShipTogetherModel.CurrentSelectTogetherRoleId, 1) : EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.OnRemoveRideSharingPassenger, -1, -1), this
                .CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILoopScrollViewComponent],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.L3e]
        ]
    }
    OnStart() {
        this.Flo = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0), this.GetItem(1)
                .GetOwner(), this.I2i), ModelManager_1.ModelManager.ShipTogetherModel
            .CurrentSelectTogetherRoleId = ModelManager_1.ModelManager.ShipTogetherModel.RiderSharingRoleId
    }
    OnBeforeShow() {
        var e = ModelManager_1.ModelManager.RoleModel.GetRoleList();
        const t = ModelManager_1.ModelManager.EditFormationModel.GetCurrentFormationData?.GetRoleIdList ?? [];
        var o, i = [];
        const n = [];
        for (const r of t) r > RoleDefine_1.ROBOT_DATA_MIN_ID && n.push(ConfigManager_1.ConfigManager.RoleConfig
            .GetTrialRoleConfig(r)
            ?.ParentId ?? 0);
        for (const s of e) ModelManager_1.ModelManager.RoleModel.IsMainRole(s.GetRoleId()) || (o = {
            RoleInstance: s,
            IsInFormation: t.includes(s.GetRoleId()) || n.includes(s.GetRoleId())
        }, i.push(o));
        i.sort((e, o) => {
            var e = e.RoleInstance,
                o = o.RoleInstance,
                i = t.includes(e.GetRoleId()) || n.includes(e.GetRoleId()),
                r = t.includes(o.GetRoleId()) || n.includes(o.GetRoleId());
            return i || r ? i && r ? 0 : i ? 1 : -1 : (r = e.GetFavorData()
                .GetFavorLevel()) !== (i = o.GetFavorData()
                .GetFavorLevel()) ? i - r : o.GetRoleCreateTime() - e.GetRoleCreateTime()
        }), this.Flo?.RefreshByData(i)
    }
}
exports.ShipTogetherView = ShipTogetherView;
//# sourceMappingURL=ShipTogetherView.js.map
