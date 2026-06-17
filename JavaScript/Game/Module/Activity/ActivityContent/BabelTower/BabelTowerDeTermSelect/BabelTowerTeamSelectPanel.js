"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BabelTowerTeamItem = exports.BabelTowerTeamSelectPanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    EditFormationDefine_1 = require("../../../../EditFormation/EditFormationDefine"),
    RoleDefine_1 = require("../../../../RoleUi/RoleDefine"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    BabelTowerRoleGridItem_1 = require("./BabelTowerRoleGridItem"),
    TEAM_ROLE_COUNT = 3;
class BabelTowerTeamSelectPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnTeamSelectCallback = void 0, this.xqe = void 0, this.jMf = [], this.Q50 = -
            1, this.Grf = () => {
                var e = new BabelTowerTeamItem;
                return e.OnToggleClickCallback = this.Frf, e
            }, this.Frf = (e, t) => {
                this.Q50 = e, this.OnTeamSelectCallback?.(e), this.xqe?.GetGenericLayout()
                    ?.RefreshWithoutDataSync(), this.xqe?.SelectGridProxy(t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.xqe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), this
        .Grf);
        for (let e = 1; e <= EditFormationDefine_1.MAX_FORMATION_ID; e++) this.jMf.push(e);
        this.xqe?.RefreshByData(this.jMf)
    }
    Refresh(e) {
        this.Q50 = this.X50(e), this.xqe?.RefreshByData(this.jMf), 0 < this.Q50 && 0 <= (e = this.jMf.indexOf(
            this.Q50)) && this.xqe?.SelectGridProxy(e)
    }
    X50(e) {
        if (0 !== e.length) {
            var t = new Set(e.filter(e => 0 < e));
            if (0 !== t.size)
                for (const r of this.jMf) {
                    var i = ModelManager_1.ModelManager.EditFormationModel.GetFormationData(r);
                    const s = new Set;
                    i?.GetRoleDataMapWithTrial(!1)
                        .forEach(e => {
                            s.add(e.ConfigId)
                        });
                    let e = !0;
                    for (const o of t)
                        if (!s.has(o)) {
                            e = !1;
                            break
                        } if (e && s.size === t.size) return r
                }
        }
        return -1
    }
    GetSelectTeamId() {
        return this.Q50
    }
}
exports.BabelTowerTeamSelectPanel = BabelTowerTeamSelectPanel;
class BabelTowerTeamItem extends GridProxyAbstract_1.GridProxyAbstract {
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
            t = new BabelTowerRoleGridItem_1.BabelTowerRoleGridItem,
            t = (this.Vrf.push(t), e.push(t.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner())), new BabelTowerRoleGridItem_1.BabelTowerRoleGridItem),
            t = (this.Vrf.push(t), e.push(t.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner())), new BabelTowerRoleGridItem_1.BabelTowerRoleGridItem);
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
        for (let e = 0; e < TEAM_ROLE_COUNT; e++) r.push(new RoleDefine_1.RoleDataWithBranch(0, 0));
        var s = ModelManager_1.ModelManager.EditFormationModel.GetFormationData(e);
        let o = 0,
            a = (s?.GetRoleDataMapWithTrial(!1)
                .forEach(e => {
                    var e = e.ConfigId,
                        t = ModelManager_1.ModelManager.RoleModel.GetRoleCurrentBranchId(e);
                    r[o] = new RoleDefine_1.RoleDataWithBranch(e, t), o++
                }), r.forEach((e, t) => {
                    this.Vrf[t].Refresh(e, !1, t)
                }), "");
        a = 9 < e ? e.toString() : "0" + e, this.GetText(1)
            ?.SetText(a), this.SetToggleForce(t)
    }
    OnDeselected(e) {
        this.SetToggleForce(!1)
    }
    SetToggleForce(e, t = !1) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(e ? 1 : 0, !1, !1, t)
    }
}
exports.BabelTowerTeamItem = BabelTowerTeamItem;
//# sourceMappingURL=BabelTowerTeamSelectPanel.js.map
