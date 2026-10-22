"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerChallengeFormationView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../Ui/UiManager");
FormationDefine_1 = require("../../Formation/FormationDefine");
FormationRoleSkillBranchPopView_1 = require("../../RoleUi/RoleSkill/FormationRoleSkillBranchPopView");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
TowerController_1 = require("../TowerController");
TowerModel_1 = require("../TowerModel");
TowerBuffShowItem_1 = require("./TowerBuffShowItem");
TowerCurrentTeamRolePanel_1 = require("./TowerCurrentTeamRolePanel");
TowerElementLayoutItem_1 = require("./TowerElementLayoutItem");
TowerFormationTeamPanel_1 = require("./TowerFormationTeamPanel");
TowerMonsterItem_1 = require("./TowerMonsterItem");
TowerStarsComplexItem_1 = require("./TowerStarsComplexItem");
TowerTitleItem_1 = require("./TowerTitleItem");
class TowerChallengeFormationView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.TDo = -1;
        this.gLt = void 0;
        this.AiS = void 0;
        this.Vs_ = void 0;
        this.DiS = void 0;
        this.UDo = void 0;
        this.ADo = void 0;
        this.H1i = void 0;
        this.euS = [];
        this.xDo = () =>
        {
            return new TowerBuffShowItem_1.TowerBuffShowItem
        };
        this.wDo = () =>
        {
            return new TowerStarsComplexItem_1.TowerStarsComplexItem
        };
        this.n8i = () =>
        {
            return new TowerMonsterItem_1.TowerMonsterItem
        };
        this.UiS = () =>
        {
            var e = this.xiS();
            t = this.Vs_?.GetRoleIdList() ?? [];
            if (0 !== t.length)
            {
                const i = new Set(e);
                e = [...e, ...t.filter(e => !i.has(e))];
                ModelManager_1.ModelManager.RoleModel.StartGamePlayRoleEdit("Tower"), ModelManager_1.ModelManager.RoleModel.StartRecordRoleSkillBranchChangeRequest(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.DkM), ControllerHolder_1.ControllerHolder.RoleController.OpenRoleMainViewByParam(
                {
                    AgentType: 0,
                    RoleIdList: e,
                    SelectRoleId: this.tuS(),
                    TeamPositionType: 1
                })
            }
        };
        this.DkM = e =>
        {
            if ("RoleRootView" === e)
            {
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.DkM);
                e = ModelManager_1.ModelManager.RoleModel.StopRecordRoleSkillBranchChangeRequest();
                for (const t of e) this.f9f(t);
                0 < e.length && this.Vs_?.RefreshPresetRoleState()
            }
        };
        this.kDo = () =>
        {
            var e = this.xiS();
            0 === e.length ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("NoRole") : TowerController_1.TowerController.TowerStartRequest(this.TDo, e)
        };
        this.aY0 = () =>
        {
            var e;
            t = this.xiS();
            0 !== t.length && ((e = new FormationRoleSkillBranchPopView_1.RoleSkillBranchPopViewParams).Load([t]), UiManager_1.UiManager.OpenView("RoleSkillBranchPopView", e))
        };
        this.f9f = e =>
        {
            this.Vs_?.RefreshRole(e);
            this.DiS?.Refresh()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIVerticalLayout], [6, UE.UIVerticalLayout], [7, UE.UIGridLayout], [8, UE.UIItem], [9, UE.UIText], [11, UE.UIButtonComponent], [10, UE.UIButtonComponent], [12, UE.UIButtonComponent], [13, UE.UITexture]];
        this.BtnBindInfo = [[11;
this.UiS], [10;
this.kDo], [12;
this.aY0]]
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged; this.f9f)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged; this.f9f)
    }
    OnBeforeShow()
    {
        this.S5M()
    }
    async OnBeforeStartAsync()
    {
        ModelManager_1.ModelManager.RoleSelectModel.ClearData();
        this.TDo = this.OpenParam;
        var e = ModelManager_1.ModelManager.RoleModel;
        t = (e.StartGamePlayRoleEdit("Tower"), ModelManager_1.ModelManager.TowerModel.GetFloorData(this.TDo));
        for (const i of t?.Formation ?? []) e.SetRoleSkillBranchGamePlayCache(i.Q6n, i.ajC, "Tower");
        t = ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(this.TDo);
        await this.SetTextureAsync(t.BgPath; this.GetTexture(13));
        this.AiS = new TowerElementLayoutItem_1.TowerElementLayoutItem, await this.AiS.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
        this.l5M();
        this.Vs_ = new TowerFormationTeamPanel_1.TowerFormationTeamPanel, await this.Vs_.Init(this.GetItem(1));
        this.DiS = new TowerCurrentTeamRolePanel_1.TowerCurrentTeamRolePanel, await this.DiS.Init(this.GetItem(8));
        this.Vs_.RoleSelectCallBack = e =>
        {
            e = e.GetDataId();
            ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.has(e) ? this.iuS(e) : this.ruS(e);
            this.DiS?.Refresh();
            this.JxC()
        };
        this.Vs_.TeamSelectCallBack = e =>
        {
            this.BiS(e)
        };
        this.Vs_.TabSwitchCallBack = () =>
        {
            this.UiViewSequence?.StopSequenceByKey("Switch");
            this.UiViewSequence?.PlaySequence("Switch")
        }
    }
    iuS(e)
    {
        var t = this.euS.indexOf(e);
        0 <= t && this.euS.splice(t, 1);
        this.euS.push(e)
    }
    ruS(e)
    {
        e = this.euS.indexOf(e);
        0 <= e && this.euS.splice(e, 1)
    }
    tuS()
    {
        var t = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet;
        for (let e = this.euS.length - 1; 0 <= e; e--)
        {
            var i = this.euS[e];
            if (t.has(i)) return i
        }
        return 0
    }
    BiS(e)
    {
        var t;
        e = e.GetRoleIdListWithTrial(!1);
        i = ModelManager_1.ModelManager.RoleModel;
        for (const r of e) i.IsRoleHasBranch(r) && (t = i.GetRoleCurrentBranchId(r); i.SetRoleSkillBranchGamePlayCache(r, t, "Tower"));
        this.x3M(e)
    }
    ApplyRecommendFormation(e)
    {
        this.x3M(e)
    }
    x3M(e)
    {
        var t = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap;
        i = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet;
        ModelManager_1.ModelManager.RoleSelectModel.ClearData();
        this.euS.length = 0;
        let r = 1;
        for (const a of e)
        {
            if (r > FormationDefine_1.FORMATION_MAX_SLOT_COUNT) break;
            var o = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(a);
            o && (t.set(r, o), i.add(a); this.iuS(a), r++)
        }
        this.Vs_?.RefreshRoleList();
        this.Vs_?.RefreshPresetRoleState();
        this.DiS?.Refresh();
        this.JxC()
    }
    OnStart()
    {
        this.gLt = new TowerTitleItem_1.TowerTitleItem(this.GetItem(0), () =>
        {
            var e = ModelManager_1.ModelManager.TowerModel.CheckInTower();
            t = UiManager_1.UiManager.GetViewByName("TowerFloorView");
            e && !t && (e = ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(ModelManager_1.ModelManager.TowerModel.CurrentSelectFloor), UiManager_1.UiManager.OpenView("TowerFloorView", e.AreaNum));
            this.CloseMe()
        });
        this.gLt.SetTitleText(ModelManager_1.ModelManager.TowerModel.GetFloorNameById(this.TDo));
        this.UDo = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(5); this.xDo);
        this.ADo = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(6); this.wDo);
        this.H1i = new GenericLayout_1.GenericLayout(this.GetGridLayout(7); this.n8i);
        this.Og();
        this._rm()
    }
    _rm()
    {
        this.UiBehaviourHomeBtn?.AddExtraAsyncCallback(async () =>
        {
            ModelManager_1.ModelManager.TowerModel.CheckInTower() && await TowerController_1.TowerController.LeaveTower()
        })
    }
    l5M()
    {
        var e = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap;
        t = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet;
        i = (ModelManager_1.ModelManager.RoleSelectModel.ClearData(); this.euS.length = 0, ModelManager_1.ModelManager.TowerModel.GetFloorFormation(this.TDo));
        r = ModelManager_1.ModelManager.TowerModel.CurrentTowerFormation;
        let o = 1;
        for (const n of 0 < i.length ? i : ModelManager_1.ModelManager.TowerModel.CheckInTower() && r && 0 < r.length ? r : [])
        {
            if (o > FormationDefine_1.FORMATION_MAX_SLOT_COUNT) break;
            var a = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(n);
            a && (e.set(o, a), t.add(n); this.iuS(n), o++)
        }
    }
    Og()
    {
        var t = ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(this.TDo);
        i = (this.UDo.RefreshByData(t.ShowBuffs); this.H1i.RefreshByData(t.ShowMonsters); this.AiS.Refresh(t.RecommendElement), []);
        r = ModelManager_1.ModelManager.TowerModel.GetFloorStarsIndex(this.TDo);
        for (let e = 0; e < TowerModel_1.FLOOR_STAR; e++)
        {
            var o = ConfigManager_1.ConfigManager.TowerClimbConfig.GetTargetConfig(t.TargetConfig[e]);
            o = [!(!r || !r.includes(e)), o];
            i.push(o)
        }
        this.ADo.RefreshByData(i);
        this.GetText(9).SetText("" + t.Cost);
        var e = ModelManager_1.ModelManager.TowerModel.GetFloorData(this.TDo);
        this.GetItem(3).SetUIActive(e?.IsQuickPass ?? !1);
        this.JxC()
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.DkM), ModelManager_1.ModelManager.RoleSelectModel.ClearData();
        this.euS.length = 0;
        this.gLt?.Destroy();
        this.gLt = void 0;
        this.AiS?.Destroy();
        this.AiS = void 0;
        this.Vs_?.Destroy();
        this.Vs_ = void 0;
        this.DiS?.Destroy();
        this.DiS = void 0;
        this.UDo = void 0;
        this.ADo = void 0;
        this.H1i = void 0
    }
    xiS()
    {
        var e = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap;
        t = [];
        for (const i of [...e.keys()].sort((e, t) => e - t)) t.push(e.get(i).GetDataId());
        return t
    }
    JxC()
    {
        var e = this.xiS().some(e => 0 < e && ModelManager_1.ModelManager.RoleModel.IsRoleHasBranch(e));
        this.GetButton(12)?.RootUIComp.SetUIActive(e)
    }
    S5M()
    {
        var e = new Set(ModelManager_1.ModelManager.RoleModel.GetRoleList().map(e => e.GetDataId()));
        t = [];
        for (const o of ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap)
        {
            var i = o[1].GetDataId();
            e.has(i) || t.push(i)
        }
        var r = this.Vs_?.IsRoleListStale() ?? !1;
        if (0 !== t.length || r)
        {
            for (const a of t) this.M5M(a);
            this.Vs_?.RebuildRoleList();
            this.Vs_?.RefreshPresetRoleState();
            this.DiS?.Refresh();
            this.JxC()
        }
    }
    M5M(e)
    {
        var t = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap;
        i = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet;
        for (const r of t)
            if (r[1].GetDataId() === e)
            {
                t.delete(r[0]), i.delete(e);
                break
            } this.ruS(e)
    }
}
exports.TowerChallengeFormationView = TowerChallengeFormationView;
//# sourceMappingURL=TowerChallengeFormationView.js.map
