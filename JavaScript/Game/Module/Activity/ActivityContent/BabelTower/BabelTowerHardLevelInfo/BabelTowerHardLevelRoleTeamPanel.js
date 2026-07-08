"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BabelTowerHardLevelRoleTeamPanel = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
BabelTowerDefine_1 = require("../BabelTowerDefine");
BabelTowerRoleSelectPanel_1 = require("./BabelTowerRoleSelectPanel");
BabelTowerTeamSelectPanel_1 = require("./BabelTowerTeamSelectPanel");
class BabelTowerHardLevelRoleTeamPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.OnRefreshCallBack = void 0;
        this.OnSelectModeChange = void 0;
        this.OnPanelClose = void 0;
        this.Ivt = void 0;
        this.Brf = void 0;
        this.krf = void 0;
        this.I6e = 0;
        this.PGd = void 0;
        this.XTt = () =>
        {
            this.SetUiActive(!1);
            this.OnPanelClose?.()
        };
        this.n81 = e =>
        {
            this.I6e = e;
            this.I9a()
        };
        this._a_ = (e, t) =>
        {
            this.$tv();
            this.krf?.RefreshTeamList();
            e = e.GetDataId();
            t ? this.Brf?.RefreshRoleGridProxy(e) : (this.Brf?.RefreshRoleGridProxy(e); this.Brf?.RefreshSelectedRoleGridProxies());
            this.OnRefreshCallBack?.()
        };
        this.Frf = t =>
        {
            if (this.PGd)
            {
                const r = [];
                t.GetRoleDataMapWithTrial(!1).forEach(e =>
                {
                    r.push(e.ConfigId)
                });
                this.PGd.RoleList = r;
                var i;
                s = ModelManager_1.ModelManager.RoleSelectModel;
                s.ClearData();
                let e = 1;
                for (const a of r) a <= 0 || (i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(a)) && (s.SelectedRoleSet.add(a), s.RoleIndexMap.set(e, i), e++, ControllerHolder_1.ControllerHolder.RoleController.SynRoleSkillBranchNormalToGamePlay(a, "BabelTower"));
                this.OnRefreshCallBack?.()
            }
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIHorizontalLayout], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UITexture]];
        this.BtnBindInfo = [[5;
this.XTt]]
    }
    async OnBeforeStartAsync()
    {
        var e = [];
        this.Brf = new BabelTowerRoleSelectPanel_1.BabelTowerRoleSelectPanel, e.push(this.Brf.CreateByActorAsync(this.GetItem(2).GetOwner()));
        this.krf = new BabelTowerTeamSelectPanel_1.BabelTowerTeamSelectPanel, e.push(this.krf.CreateByActorAsync(this.GetItem(3).GetOwner())), await Promise.all(e);
        this.Brf.OnRoleSelect = this._a_;
        this.krf.OnTeamSelect = this.Frf
    }
    OnStart()
    {
        this.Ivt = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), () =>
        {
            var e = new TeamTabItem;
            return e.SetToggleClickCallback(this.n81), e
        });
        this.Ivt.RefreshByData([BabelTowerDefine_1.babelTowerTextKey.RoleList, BabelTowerDefine_1.babelTowerTextKey.UseTeam], () =>
        {
            this.n81(0)
        })
    }
    I9a()
    {
        if (this.PGd)
        {
            var e = this.I6e;
            switch (this.Ivt?.SelectGridProxy(e, !1); this.Brf?.SetUiActive(0 === e); this.krf?.SetUiActive(1 === e), e)
            {
                case 0:
                    this.Ktv();
                    this.Brf?.RefreshWithSelectedState(this.Qtv());
                    break;
                case 1:
                    this.krf?.RefreshTeamList()
            }
            this.OnSelectModeChange?.(e)
        }
    }
    Qtv()
    {
        var e = [...ModelManager_1.ModelManager.RoleModel.GetRoleList()];
        if (this.PGd)
        {
            var t = this.PGd.InstanceId;
            t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(t)?.FightFormationId;
            t = ConfigManager_1.ConfigManager.EditBattleTeamConfig.GetFightFormationConfig(t);
            if (t)
                for (const s of t.TrialRole ?? [])
                {
                    var i = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfigByGroupId(s);
                    i && (i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(i.Id)) && e.push(i)
                }
        }
        return e
    }
    SetLevelInfo(e)
    {
        this.PGd = e
    }
    Refresh()
    {
        this.I9a()
    }
    Ktv()
    {
        if (this.PGd)
        {
            var t;
            i = ModelManager_1.ModelManager.RoleSelectModel;
            i.ClearData();
            let e = 1;
            for (const s of this.PGd.RoleList) s <= 0 || (t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(s)) && (i.SelectedRoleSet.add(s), i.RoleIndexMap.set(e, t), e++)
        }
    }
    $tv()
    {
        this.PGd && (this.PGd.RoleList = [...ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet])
    }
    RefreshPanel()
    {
        var e = this.Ivt.GetSelectedGridIndex();
        if (!(e < 0)) switch (e)
        {
            case 0:
                this.Ktv();
                this.Brf?.RefreshSelectedRoleGridProxies();
                break;
            case 1:
                this.krf?.RefreshTeamList()
        }
    }
    RefreshRoleSkillBranch(e)
    {
        this.Brf?.RefreshRole(e)
    }
}
exports.BabelTowerHardLevelRoleTeamPanel = BabelTowerHardLevelRoleTeamPanel;
class TeamTabItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Erf = void 0;
        this.N8e = e =>
        {
            1 === e && this.Erf?.(this.GridIndex)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.N8e]]
    }
    OnStart()
    {
        this.GetItem(2)?.SetUIActive(!1)
    }
    Refresh(e, t, i)
    {
        this.GetText(1)?.ShowTextNew(e);
        this.Oei(t)
    }
    SetToggleClickCallback(e)
    {
        this.Erf = e
    }
    OnSelected(e)
    {
        this.Oei(!0), e && this.Erf?.(this.GridIndex)
    }
    OnDeselected(e)
    {
        this.Oei(!1)
    }
    Oei(e)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(e ? 1 : 0, !1)
    }
}
//# sourceMappingURL=BabelTowerHardLevelRoleTeamPanel.js.map
