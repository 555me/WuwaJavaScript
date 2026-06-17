"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BabelTowerHardLevelRoleTeamPanel = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    BabelTowerDefine_1 = require("../BabelTowerDefine"),
    BabelTowerRoleSelectPanel_1 = require("./BabelTowerRoleSelectPanel"),
    BabelTowerTeamSelectPanel_1 = require("./BabelTowerTeamSelectPanel");
class BabelTowerHardLevelRoleTeamPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnRefreshCallBack = void 0, this.OnSelectModeChange = void 0, this
            .OnTeamSelectComplete = void 0, this.OnPanelClose = void 0, this.Ivt = void 0, this.Brf = void 0,
            this.krf = void 0, this.I6e = 0, this.PGd = void 0, this.kPt = !1, this.Lrt = !1, this.Htv = !1,
            this.jtv = !1, this.XTt = () => {
                this.Hide(), this.OnPanelClose?.()
            }, this.f9f = e => {
                var t = this.Ivt?.GetSelectedGridIndex();
                if (!(void 0 === t || t < 0)) switch (t) {
                    case 0:
                        this.Brf?.RefreshRole(e);
                        break;
                    case 1:
                        this.krf?.RefreshTeamList()
                }
            }, this.n81 = e => {
                this.I6e = e, this.I9a()
            }, this._a_ = (e, t) => {
                this.$tv(), this.krf?.RefreshTeamList(), this.Brf?.OnlyRefreshScroll(), this.OnRefreshCallBack?.
                    ()
            }, this.Frf = e => {
                if (this.PGd) {
                    const i = [];
                    e.GetRoleDataMapWithTrial(!1)
                        .forEach(e => {
                            i.push(e.ConfigId)
                        }), this.PGd.RoleList = i, ModelManager_1.ModelManager.RoleSelectModel.ClearData();
                    for (let e = 0; e < i.length; e++) {
                        var t = i[e];
                        0 < t && (ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.add(t), t =
                            ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t), ModelManager_1
                            .ModelManager.RoleSelectModel.RoleIndexMap.set(e + 1, t))
                    }
                    this.OnRefreshCallBack?.()
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UITexture]
        ], this.BtnBindInfo = [
            [5, this.XTt]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.Brf = new BabelTowerRoleSelectPanel_1.BabelTowerRoleSelectPanel, e.push(this.Brf
                .CreateByActorAsync(this.GetItem(2)
                    .GetOwner())), this.krf = new BabelTowerTeamSelectPanel_1.BabelTowerTeamSelectPanel, e.push(
                this.krf.CreateByActorAsync(this.GetItem(3)
                    .GetOwner())), await Promise.all(e), this.Brf.OnRoleSelect = this._a_, this.krf
            .OnTeamSelect = this.Frf, this.kPt = !0, this.PGd && (this.Htv = !0)
    }
    OnStart() {
        this.Ivt = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), () => {
            var e = new TeamTabItem;
            return e.SetToggleClickCallback(this.n81), e
        }), this.Ivt.RefreshByData([BabelTowerDefine_1.babelTowerTextKey.RoleList, BabelTowerDefine_1
            .babelTowerTextKey.UseTeam
        ], () => {
            this.n81(0)
        })
    }
    OnBeforeShow() {
        this.Lrt = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchChanged, this
            .f9f), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnRoleSkillBranchInGamePlayChanged, this.f9f), this.kPt ? this.I9a() : this.Htv = !0
    }
    OnAfterShow() {
        this.Htv && this.kPt && (this.Htv = !1, this.I9a())
    }
    OnAfterHide() {
        this.Lrt = !1, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchChanged, this
            .f9f), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnRoleSkillBranchInGamePlayChanged, this.f9f)
    }
    OnBeforeDestroy() {
        this.Ivt = void 0, this.Brf = void 0, this.krf = void 0
    }
    I9a() {
        if (this.PGd && !this.jtv) {
            this.jtv = !0;
            try {
                var e = this.I6e;
                switch (this.Ivt?.SelectGridProxy(e, !1), this.Brf?.SetUiActive(0 === e), this.krf?.SetUiActive(
                        1 === e), e) {
                    case 0:
                        this.Ktv(), this.Brf?.RefreshWithSelectedState(this.Qtv());
                        break;
                    case 1:
                        this.krf?.RefreshTeamList()
                }
                this.OnSelectModeChange?.(e)
            } finally {
                this.jtv = !1
            }
        }
    }
    Qtv() {
        var e = [...ModelManager_1.ModelManager.RoleModel.GetRoleList()];
        if (this.PGd) {
            var t = this.PGd.InstanceId,
                t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(t)
                ?.FightFormationId,
                t = ConfigManager_1.ConfigManager.EditBattleTeamConfig.GetFightFormationConfig(t);
            if (t)
                for (const s of t.TrialRole ?? []) {
                    var i = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfigByGroupId(s);
                    i && (i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(i.Id)) && e.push(i)
                }
        }
        return e
    }
    SetLevelInfo(e) {
        this.PGd = e, this.kPt && this.Lrt ? this.I9a() : this.Htv = !0
    }
    Ktv() {
        if (this.PGd) {
            ModelManager_1.ModelManager.RoleSelectModel.ClearData();
            for (let e = 0; e < this.PGd.RoleList.length; e++) {
                var t = this.PGd.RoleList[e];
                0 < t && (ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.add(t), t = ModelManager_1
                    .ModelManager.RoleModel.GetRoleDataById(t), ModelManager_1.ModelManager.RoleSelectModel
                    .RoleIndexMap.set(e + 1, t))
            }
        }
    }
    $tv() {
        if (this.PGd) {
            var t = ModelManager_1.ModelManager.BabelTowerModel,
                i = (t.ClearAllTeamRoleData(), [...ModelManager_1.ModelManager.RoleSelectModel
                .SelectedRoleSet]),
                s = [];
            for (let e = 0; e < i.length; e++) {
                var a, r = i[e] ?? 0;
                s.push(r), 0 < r && (a = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(r)
                    ?.GetRoleId() ?? r, t.AddAllTeamRoleData({
                        BelongTo: 0,
                        RoleId: a,
                        RoleIdEdit: r,
                        TeamIndex: 0,
                        TeamId: 0,
                        PositionIndex: e
                    }))
            }
            this.PGd.RoleList = s
        }
    }
    RefreshPanel() {
        var e = this.Ivt.GetSelectedGridIndex();
        if (!(e < 0)) switch (e) {
            case 0:
                this.Ktv(), this.Brf?.OnlyRefreshScroll();
                break;
            case 1:
                this.krf?.RefreshTeamList()
        }
    }
}
exports.BabelTowerHardLevelRoleTeamPanel = BabelTowerHardLevelRoleTeamPanel;
class TeamTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Erf = void 0, this.N8e = e => {
            1 === e && this.Erf?.(this.GridIndex)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    OnStart() {
        this.GetItem(2)
            ?.SetUIActive(!1)
    }
    Refresh(e, t, i) {
        this.GetText(1)
            ?.ShowTextNew(e), this.Oei(t)
    }
    SetToggleClickCallback(e) {
        this.Erf = e
    }
    OnSelected(e) {
        this.Oei(!0), e && this.Erf?.(this.GridIndex)
    }
    OnDeselected(e) {
        this.Oei(!1)
    }
    Oei(e) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(e ? 1 : 0, !1)
    }
}
//# sourceMappingURL=BabelTowerHardLevelRoleTeamPanel.js.map
