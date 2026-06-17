"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerTeamSelectPanel = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    EditFormationDefine_1 = require("../../../../../EditFormation/EditFormationDefine"),
    RoleDefine_1 = require("../../../../../RoleUi/RoleDefine"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew"),
    WheelTowerRoleGridItem_1 = require("./WheelTowerRoleGridItem");
class WheelTowerTeamSelectPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnTeamSelectCallback = void 0, this.xqe = void 0, this.jMf = [], this.Grf =
        () => {
                var e = new WheelTowerTeamItem;
                return e.OnToggleClickCallback = this.Frf, e
            }, this.Frf = (e, t) => {
                this.OnTeamSelectCallback?.(e), this.xqe?.GetGenericLayout()
                    ?.RefreshWithoutDataSync(), this.xqe?.SelectGridProxy(t)
            }, this.eje = () => {
                ControllerHolder_1.ControllerHolder.EditFormationController.OpenEditFormationView(!1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.eje]
        ]
    }
    OnStart() {
        this.xqe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), this
        .Grf);
        for (let e = 1; e <= EditFormationDefine_1.MAX_FORMATION_ID; e++) this.jMf.push(e);
        this.xqe?.RefreshByData(this.jMf)
    }
    Refresh() {
        var e = this.xqe.GetSelectedIndex();
        this.xqe?.GetScrollItemByIndex(e)
            ?.SetToggleForce(!1, !0), this.xqe?.RefreshByData(this.jMf)
    }
}
exports.WheelTowerTeamSelectPanel = WheelTowerTeamSelectPanel;
class WheelTowerTeamItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnToggleClickCallback = void 0, this.Nrf = -1, this.Vrf = [], this.N8e =
    () => {
            this.OnToggleClickCallback?.(this.Nrf, this.GridIndex)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [],
            t = new WheelTowerRoleGridItem_1.WheelTowerRoleGridItem,
            t = (this.Vrf.push(t), e.push(t.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner())), new WheelTowerRoleGridItem_1.WheelTowerRoleGridItem),
            t = (this.Vrf.push(t), e.push(t.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner())), new WheelTowerRoleGridItem_1.WheelTowerRoleGridItem);
        this.Vrf.push(t), e.push(t.CreateThenShowByActorAsync(this.GetItem(4)
            .GetOwner())), await Promise.all(e)
    }
    OnStart() {
        const e = this.GetExtendToggle(0);
        e?.CanExecuteChange.Bind(() => 0 === e.ToggleState)
    }
    Refresh(e, t, i) {
        this.Nrf = e;
        const r = [];
        for (let e = 0; e < ModelManager_1.ModelManager.WheelTowerModel.GetTeamMaxRoleCount(); e++) r.push(
            new RoleDefine_1.RoleDataWithBranch(0, 0));
        var s = ModelManager_1.ModelManager.EditFormationModel.GetFormationData(e);
        let o = 0,
            l = (s?.GetRoleDataMapWithTrial(!1)
                .forEach(e => {
                    var e = e.ConfigId,
                        t = ModelManager_1.ModelManager.RoleModel.GetRoleCurrentBranchId(e);
                    r[o] = new RoleDefine_1.RoleDataWithBranch(e, t), o++
                }), r.forEach((e, t) => {
                    this.Vrf[t].Refresh(e, !1, t)
                }), "");
        l = 9 < e ? e.toString() : "0" + e, this.GetText(1)
            ?.SetText(l)
    }
    OnDeselected(e) {
        this.SetToggleForce(!1)
    }
    SetToggleForce(e, t = !1) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(e ? 1 : 0, !1, !1, t)
    }
}
//# sourceMappingURL=WheelTowerTeamSelectPanel.js.map
