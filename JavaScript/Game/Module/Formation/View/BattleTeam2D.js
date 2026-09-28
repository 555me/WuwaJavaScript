"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleTeam2D = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
MiniElementItem_1 = require("../../Common/MiniElementItem");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
InstanceDungeonController_1 = require("../../InstanceDungeon/InstanceDungeonController");
InstanceDungeonEntranceController_1 = require("../../InstanceDungeon/InstanceDungeonEntranceController");
OnlineController_1 = require("../../Online/OnlineController");
QuickRoleSelectView_1 = require("../../RoleSelect/QuickRoleSelectView");
TeamRoleSelectView_1 = require("../../RoleSelect/TeamRoleSelectView");
RoleUtils_1 = require("../../RoleUi/RoleUtils");
SceneTeamDefine_1 = require("../../SceneTeam/SceneTeamDefine");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
TowerDefenceController_1 = require("../../TowerDefence/TowerDefenceController");
LguiUtil_1 = require("../../Util/LguiUtil");
FormationController_1 = require("../Controller/FormationController");
FormationValidators_1 = require("../Controller/FormationValidators");
FormationViewDragController_1 = require("../Controller/FormationViewDragController");
DangoAbyssViewExtension_1 = require("../Extension/View/DangoAbyssViewExtension");
MultiPlayerViewExtension_1 = require("../Extension/View/MultiPlayer/MultiPlayerViewExtension");
TowerViewExtension_1 = require("../Extension/View/TowerViewExtension");
ViewExtensionRegistry_1 = require("../Extension/View/ViewExtensionRegistry");
BattleTeamDataProvider_1 = require("../Model/BattleTeamDataProvider");
BattleTeamEnterFlow_1 = require("./BattleTeamEnterFlow");
FormationViewBase_1 = require("./FormationViewBase");
FormationSlotPresenter_1 = require("./Slot/FormationSlotPresenter");
class BattleTeam2D extends FormationViewBase_1.FormationViewBase
{
    constructor()
    {
        super(...arguments);
        this.Provider = new BattleTeamDataProvider_1.BattleTeamDataProvider;
        this.Validator = new FormationValidators_1.BattleTeamContextValidator;
        this.Presenter = new FormationSlotPresenter_1.SlotPresenter2D;
        this.d4t = !1;
        this.Jqv = void 0;
        this.Zqv = void 0;
        this.eOv = void 0;
        this.tOv = [];
        this.Keys = {
            Close: 3,
            Tab: 11,
            Confirm: 4,
            QuickSelect: 19,
            Loading: 28,
            ConfirmText: 5
        };
        this.OnRefreshRoleView = e =>
        {
            this.IsDestroyOrDestroying || (this.RefreshAllRoleView(this.EditFormationId, e); this.RefreshConfirmButton(); this.f4t(); this.p4t())
        };
        this.iOv = e =>
        {
            this.OnRefreshRoleView()
        };
        this.OnClickConfirm = () =>
        {
            BattleTeamEnterFlow_1.BattleTeamEnterFlow.Execute(
            {
                CanUseSpecialTrialRole: this.CanUseSpecialTrailRole,
                RefreshConfirm: () =>
                {
                    this.RefreshConfirmButton()
                }
            })
        };
        this.OnClickClose = () =>
        {
            var e;
            t = ModelManager_1.ModelManager.BattleTeamModel;
            t.Context.IsMultiInstanceDungeon ? (t = t.IsLeaderSelf ? 7 : 6, (t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(t)).FunctionMap.set(2, () =>
            {
                FormationController_1.FormationController.ExitBattleTeam()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : (t = ModelManager_1.ModelManager.TowerModel.CheckInTower(); e = UiManager_1.UiManager.GetViewByName("TowerFloorView"), t && !e && (t = ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(ModelManager_1.ModelManager.TowerModel.CurrentSelectFloor), UiManager_1.UiManager.OpenView("TowerFloorView", t.AreaNum)), FormationController_1.FormationController.ExitBattleTeam())
        };
        this.OnClickQuickSelect = () =>
        {
            if (!UiManager_1.UiManager.IsViewOpen("QuickRoleSelectView"))
            {
                var e = ModelManager_1.ModelManager.BattleTeamModel;
                t = [];
                for (const r of e.GetAllSlots())
                {
                    var i = r.RoleData;
                    i && t.push(i.ConfigId)
                }
                e = e.GetRoleList();
                e = new QuickRoleSelectView_1.QuickRoleSelectViewData(this.rOv(), t, e);
                e.OnConfirm = this.OnQuickSelectConfirm;
                e.CanConfirm = this.OnQuickSelectCanConfirm;
                e.CanSelectRole = this.OnQuickSelectCanSelect;
                e.OnBack = this.O4t;
                e.OnHideFinish = this.P4t;
                e.CanUseSpecialTrialRole = this.CanUseSpecialTrailRole, UiManager_1.UiManager.OpenView("QuickRoleSelectView", e, (e, t) =>
                {
                    e && this.AddChildViewById(t)
                });
                this.SetCloseButtonVisible(!1)
            }
        };
        this.OnAddRoleButtonClicked = e =>
        {
            var t = ModelManager_1.ModelManager.BattleTeamModel;
            if (t.Context.GetFightFormation()?.ChooseRole)
            {
                t.SetCurrentEditPosition(e);
                this.EditPosition = e;
                var i;
                r = t.GetSlot(e);
                if (r)
                {
                    const o = r.RoleData;
                    if (o)
                    {
                        if (t.Context.IsMultiInstanceDungeon && ModelManager_1.ModelManager.InstanceDungeonModel.IsMatchTeamHost() && !o.IsSelf) return (i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(101)).FunctionMap.set(2, () =>
                        {
                            InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.KickMatchTeamPlayerRequest(o.PlayerId)
                        }), void ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i);
                        if (!r.CanEditRoleSlot) return void ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("BattleTeamNotMyRole");
                        if (!t.IsLeaderSelf && o.IsReady) return void ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("BattleTeamReadyRole")
                    }
                    else
                    {
                        if (t.Context.IsMultiInstanceDungeon && !ModelManager_1.ModelManager.InstanceDungeonModel.IsMatchTeamHost()) return void ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("BattleTeamNotMyRole");
                        if (r.IsProhibit) return void ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("BattleTeamPositionCanNotEdit")
                    }
                    this.j4t(e);
                    this.SetCloseButtonVisible(!1)
                }
            }
            else ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("NoChangeRole")
        };
        this.OnEnsureFormation = t =>
        {
            var i = ModelManager_1.ModelManager.BattleTeamModel;
            r = i.CurrentEditRoleSlotData;
            e = r?.RoleData;
            if (e && !e.IsSelf) Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[BattleTeam2D]无法改变别的玩家的角色"), ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamLastRole");
            else
            {
                this.SetCloseButtonVisible(!0);
                var o;
                n = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t);
                if (n && (n.IsTrialRole() || i.Context.CanAddRoleToEditTeam(t)))
                {
                    switch (this.Validator.GetEditResultType(t))
                    {
                        case 2:
                            e && ModelManager_1.ModelManager.TowerDefenseModel.ResetPhantomOwnerDataByConfigId(e.ConfigId), r.ResetRoleData();
                            break;
                        case 3:
                            if (!r) return void ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("IsInTeam");
                            var a = i.GetSlotDataByConfigId(t);
                            if (!a) return;
                            var l = a.RoleData;
                            if (!l) return;
                            var s = r.RoleData;
                            if (!s) return void a.ResetRoleData();
                            a.SetRoleData(s);
                            r.SetRoleData(l);
                            break;
                        case 4:
                            return;
                        default:
                        {
                            a = n.GetLevelData();
                            let e = r.RoleData;
                            e ? ModelManager_1.ModelManager.TowerDefenseModel.ResetPhantomOwnerDataByConfigId(e.ConfigId) : e = i.CreateRoleDataFromRoleInstance(n);
                            e.ConfigId = t;
                            e.Level = a.GetLevel();
                            e.SkinId = n.GetRoleSkinId();
                            r.SetRoleData(e);
                            break
                        }
                    }
                    i.Context.IsMultiInstanceDungeon ? (o = i.OwnRoleConfigIdList, Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[BattleTeam2D]请求改变战前编队角色:RoleConfigList", ["RoleConfigList", o]), InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.MatchChangeRoleRequest(i.OwnRoleConfigIdList[0])) : (this.f4t(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshBattleRoleSlot, "点击确认编队时(选人界面)"))
                }
            }
        };
        this.OnQuickSelectConfirm = t =>
        {
            this.SetCloseButtonVisible(!0);
            var i = ModelManager_1.ModelManager.BattleTeamModel;
            for (const e of i.SelfRoleSlotDataRoleIdList) t.includes(e) || ModelManager_1.ModelManager.TowerDefenseModel.ResetPhantomOwnerDataByConfigId(e);
            for (let e = 1; e <= SceneTeamDefine_1.SCENE_TEAM_MAX_NUM; e++)
            {
                var r;
                o = i.GetSlot(e);
                o.IsProhibit ? o.ResetRoleData() : e > t.length ? o.ResetRoleData() : (r = t[e - 1]; r = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(r); r = i.CreateRoleDataFromRoleInstance(r); o.SetRoleData(r))
            }
            this.f4t(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshBattleRoleSlot, "点击确认编队时(选人界面)")
        };
        this.P4t = () =>
        {
            this.SetCloseButtonVisible(!0);
            this.OnRefreshRoleView();
            var e = ModelManager_1.ModelManager.BattleTeamModel;
            e.Context.IsMultiInstanceDungeon && e.LeaderPlayerId && OnlineController_1.OnlineController.MatchChangePlayerUiStateRequest(ModelManager_1.ModelManager.InstanceDungeonEntranceModel.EditBattleTeamMatching ? Protocol_1.Aki.Protocol.G5s.Proto_Matching : Protocol_1.Aki.Protocol.G5s.Proto_Wait)
        };
        this.O4t = () =>
        {
            this.SetCloseButtonVisible(!0)
        };
        this.GLg = (i, r, o, n) =>
        {
            var a = ModelManager_1.ModelManager.BattleTeamModel;
            for (let t = 1; t <= SceneTeamDefine_1.SCENE_TEAM_MAX_NUM; t++)
            {
                var l;
                s = a.GetSlot(t);
                if (s.IsProhibit) s.ResetRoleData();
                else
                {
                    let e = 0;
                    t === i && (e = o), (e = t === r ? n : e) && (l = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e); l = a.CreateRoleDataFromRoleInstance(l); s.SetRoleData(l))
                }
            }
            this.OnRefreshRoleView([i, r])
        };
        this.w4t = () =>
        {
            this.Zqv?.OnClickAddPlayer()
        };
        this.B4t = () =>
        {
            this.Zqv?.OnClickInvite()
        };
        this.V4t = () =>
        {
            this.Zqv?.OnClickChat()
        };
        this.b4t = () =>
        {
            this.eOv?.OnClickTowerDetails()
        };
        this.q4t = () =>
        {
            this.eOv?.OnClickTowerRecommend()
        };
        this.OnFormationButtonClicked = e =>
        {
            if (this.d4t) this.d4t = !1;
            else
            {
                var e = e + 1;
                t = (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[BattleTeam2D] 当点击编队按钮时", ["formationId", e]), ModelManager_1.ModelManager.BattleTeamModel);
                i = ModelManager_1.ModelManager.RoleModel;
                r = ModelManager_1.ModelManager.FormationModel.GetFormationData(e)?.RoleIdList;
                for (const a of t.SelfRoleSlotDataRoleIdList) ModelManager_1.ModelManager.TowerDefenseModel.ResetPhantomOwnerDataByConfigId(a);
                for (let e = 1; e <= SceneTeamDefine_1.SCENE_TEAM_MAX_NUM; e++)
                {
                    var o;
                    n = t.GetSlot(e);
                    r ? !n.IsProhibit && (o = r[e - 1]) ? (o = i.GetRoleDataById(o); o = t.CreateRoleDataFromRoleInstance(o); n.SetRoleData(o)) : n.ResetRoleData() : n.ResetRoleData()
                }
                this.OnRefreshRoleView(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshBattleRoleSlot, "单机切换队伍时")
            }
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [5, UE.UIText], [6, UE.UIButtonComponent], [7, UE.UIButtonComponent], [8, UE.UIButtonComponent], [9, UE.UIItem], [10, UE.UIText], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIButtonComponent], [15, UE.UIButtonComponent], [16, UE.UIText], [17, UE.UISprite], [18, UE.UIText], [19, UE.UIButtonComponent], [20, UE.UIItem], [21, UE.UIItem], [22, UE.UIItem], [23, UE.UIItem], [24, UE.UIItem], [25, UE.UIItem], [26, UE.UIItem], [27, UE.UIItem], [28, UE.UIItem], [31, UE.UISprite], [32, UE.UIText]];
        this.BtnBindInfo = [[4;
this.OnClickConfirm], [3;
this.OnClickClose], [19;
this.OnClickQuickSelect], [6;
this.w4t], [7;
this.B4t], [8;
this.V4t], [14;
this.b4t], [15;
this.q4t]]
    }
    GetExtraResourceId()
    {
        var e = ModelManager_1.ModelManager.BattleTeamModel.Context.InstanceDungeonId;
        if (void 0 !== e && 33 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)?.InstSubType) return "UiView_CelebrationBattleTeam";
        return "UiView_BattleTeam"
    }
    async OnBeforeStartAsync()
    {
        this.InitCommonStartContext();
        this.CZf();
        var e = ModelManager_1.ModelManager.BattleTeamModel;
        t = (e.InitAllRoleSlotData(), e.Context.IsMultiInstanceDungeon);
        i = ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation();
        r = e.Context.IsMowingInstance;
        if (this.vy1(); this.GetButton(8).RootUIComp.SetUIActive(t); this.GetItem(12).SetUIActive(!t && !i && !r); this.GetButton(14).RootUIComp.SetUIActive(i || r); this.GetButton(15).RootUIComp.SetUIActive(i); this.GetItem(13).SetUIActive(i || r), i)
        {
            ModelManager_1.ModelManager.RoleModel.StartGamePlayRoleEdit("Tower");
            var o = ModelManager_1.ModelManager.TowerModel.CurrentSelectFloor;
            o = ModelManager_1.ModelManager.TowerModel.GetFloorData(o);
            if (o)
                for (const l of o.Formation) ModelManager_1.ModelManager.RoleModel.SetRoleSkillBranchGamePlayCache(l.Q6n, l.ajC, "Tower"), 0 < l.ajC && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 110, "[BattleTeam2D][玩法技能分支] 爬塔读取记录-RoleId", ["RoleId", l.Q6n], ["SkillBranchId", l.ajC])
        }
        else r ? ModelManager_1.ModelManager.RoleModel.StartGamePlayRoleEdit("Mowing") : ModelManager_1.ModelManager.RoleModel.StartGamePlayRoleEdit("Normal");
        t ? (this.GetItem(12).SetUIActive(!1); this.GetItem(9).SetUIActive(!1)) : i ? (this.GetItem(12).SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalText(this.GetText(18), "EditBattleTeamTitle")) : (this.d4t = !0, await this.CreateAllFormationButtons());
        this.SetCloseButtonVisible(!0), await this.CreateAllSlotsAsync();
        this.Jqv = new RecommendElementComponent(this.GetItem(22); this.GetItem(20); this.GetItem(21); this.GetItem(23));
        this.Zqv = new MultiPlayerViewExtension_1.MultiPlayerViewExtension(this.RootItem; this.GetItem(9); this.GetText(10), () => this.Presenter.RoleSlots, () =>
        {
            this.RefreshConfirmButton()
        }, () =>
        {
            this.f4t()
        }, () => ModelManager_1.ModelManager.BattleTeamModel.Context.IsMultiInstanceDungeon);
        this.eOv = new TowerViewExtension_1.TowerViewExtension(() =>
        {
            this.f4t()
        });
        this.tOv = ViewExtensionRegistry_1.ViewExtensionRegistry.AttachAll([this.Zqv;
this.eOv, new DangoAbyssViewExtension_1.DangoAbyssViewExtension(() =>
            {
                this.f4t()
            })]);
        this.RefreshAllRoleView(this.EditFormationId);
        this.f4t();
        this.RefreshConfirmButton();
        this.mGe(i);
        this.Ore();
        this.p4t();
        var n = [];
        for (const s of e.GetRoleList())
        {
            var a = s.GetDataId();
            RoleUtils_1.RoleUtils.IsTrialRole(a) && n.push(a)
        }
        0 < n.length && await ControllerHolder_1.ControllerHolder.RoleController.RobotRolePropRequest(n)
    }
    CZf()
    {
        var e = this.OpenParam;
        t = ModelManager_1.ModelManager.BattleTeamModel;
        i = t.Context.IsMultiInstanceDungeon;
        this.CanUseSpecialTrailRole = (e?.CanUseSpecialTrailRole ?? !0) && !i;
        t.CanUseSpecialTrialRole = this.CanUseSpecialTrailRole
    }
    vy1()
    {
        var e = this.GetButton(19);
        if (e)
        {
            var t = ModelManager_1.ModelManager.BattleTeamModel;
            i = t.Context.InstanceDungeonId;
            if (void 0 !== i)
                if (33 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(i)?.InstSubType) return void e.RootUIComp.SetUIActive(!1);
            e.RootUIComp.SetUIActive(!t.Context.IsMultiInstanceDungeon)
        }
    }
    OnBeforeShow()
    {
        this.Presenter.ActivateDragData(), UiManager_1.UiManager.IsViewOpen("OnlineInstanceMatchTips") && UiManager_1.UiManager.CloseView("OnlineInstanceMatchTips");
        this.GetItem(27)?.SetUIActive(ModelManager_1.ModelManager.MultiMotorModel.CheckInMultiMotorEditFormationState())
    }
    OnStart()
    {
        var e;
        this.TabComponent && (e = (ModelManager_1.ModelManager.FormationModel.CurrentFormationId ?? 1) - 1; this.TabComponent.SelectToggleByIndex(e); this.TabComponent.ScrollToToggleByIndex(e); this.TabComponent.GetTabItemByIndex(e)?.ShowTeamBattleTips(); this.TabComponent.SetCanChange(() => FormationViewDragController_1.FormationViewDragController.DraggingIndex <= 0))
    }
    OnBeforeDestroy()
    {
        this.Jqv?.Destroy();
        this.Jqv = void 0, ViewExtensionRegistry_1.ViewExtensionRegistry.DetachAll(this.tOv);
        this.tOv = [];
        this.Zqv = void 0;
        this.eOv = void 0, ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SetEditBattleTeamMatching(!1);
        var e = ModelManager_1.ModelManager.InstanceDungeonModel?.GetMatchTeamInfo();
        e = (e && e.P9n !== Protocol_1.Aki.Protocol.B5s.Proto_EnterInstStart && ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveMatchTeamRequest(), ModelManager_1.ModelManager.BattleTeamModel);
        t = ModelManager_1.ModelManager.TowerModel.CheckInTower();
        e.Context.IsMultiInstanceDungeon || t || (InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.RevertEntranceFlowStep(), e.Context.SetInstanceDungeonId(void 0)), InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.OnEditBattleViewClose(), e.Context.IsMultiEntry && e.Context.SetMultiEntry(!1);
        e.CanUseSpecialTrialRole = !1;
        this.kre();
        this.d4t = !1, e.IsFormTeleportAction && (e.IsFormTeleportAction = !1, InstanceDungeonController_1.InstanceDungeonController.TeleportDungeonRequest([], !1)), super.OnBeforeDestroy()
    }
    async CreateAllSlotsAsync()
    {
        await this.Presenter.CreateAllAsync(
        {
            GetItem: e => this.GetItem(e),
            SlotKeys: [0, 1, 2],
            DragRoleItemKey: 26,
            OnAddRole: this.OnAddRoleButtonClicked,
            ExchangeCallback: this.GLg,
            Provider: this.Provider
        })
    }
    RefreshAllRoleView(t, i)
    {
        var r = ModelManager_1.ModelManager.BattleTeamModel;
        o = (r.RefreshAllEmptySlotData(); r.GetAllSlots());
        if (0 !== o.length)
        {
            for (let e = 1; e <= SceneTeamDefine_1.SCENE_TEAM_MAX_NUM; e++)
            {
                var n;
                a = o[e - 1];
                a && (n = this.Presenter.GetByPosition(e)) && (a.IsProhibit ? (this.Presenter.Reset(e); n.SetCanAddRole(!1)) : i && !i.includes(e) || (n.SetCanAddRole(!0); this.RefreshRoleView(t, e), r.Context.IsMultiInstanceDungeon && (n.RefreshThirdPartyItem(a.RoleData?.ThirdPartyOnlineId), n.RefreshPrepareState())))
            }
            this.p4t(), ViewExtensionRegistry_1.ViewExtensionRegistry.InvokeViewRefresh(this.tOv)
        }
    }
    RefreshRoleView(e, t)
    {
        var i = this.Provider.BuildSlotDisplayData(t);
        i.ConfigId <= 0 ? this.Presenter.Reset(t) : this.Presenter.Refresh(t, i)
    }
    RefreshConfirmButton()
    {
        var e = this.GetText(5);
        t = this.GetButton(6).RootUIComp;
        i = this.GetButton(7).RootUIComp;
        r = ModelManager_1.ModelManager.BattleTeamModel;
        if (r.Context.IsMultiInstanceDungeon)
        {
            var o = ModelManager_1.ModelManager.InstanceDungeonModel;
            if (o.IsMatchTeamHost())
            {
                var n = ModelManager_1.ModelManager.InstanceDungeonEntranceModel.EditBattleTeamMatching;
                const a = n ? "EditBattleTeamCancelMatch" : "MatchingButtonLeader";
                LguiUtil_1.LguiUtil.SetLocalText(e, a);
                n = o.IsTeamNotFull() && !n;
                n = (t.SetUIActive(n), !o.IsAllPlayerInMatchTeam());
                i.SetUIActive(n)
            }
            else
            {
                const a = r.IsSelfReady ? "MatchingButtonMemberCancel" : "MatchingButtonMember";
                LguiUtil_1.LguiUtil.SetLocalText(e, a);
                t.SetUIActive(!1), void i.SetUIActive(!1)
            }
        }
        else LguiUtil_1.LguiUtil.SetLocalText(e, "MatchingButtonLeader");
        t.SetUIActive(!1);
        i.SetUIActive(!1)
    }
    f4t()
    {
        this.jXy();
        var e;
        t = this.GetButton(4);
        i = ModelManager_1.ModelManager.BattleTeamModel;
        if (i.Context.IsMultiInstanceDungeon && ModelManager_1.ModelManager.InstanceDungeonModel.IsMatchTeamHost()) return ModelManager_1.ModelManager.InstanceDungeonEntranceModel.EditBattleTeamMatching ? void t.SetSelfInteractive(!0) : i.IsAllReady ? ViewExtensionRegistry_1.ViewExtensionRegistry.CollectEnterGate(this.tOv).Ok ? void t.SetSelfInteractive(!0) : void t.SetSelfInteractive(!1) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[BattleTeam2D] 有玩家未准备"), void t.SetSelfInteractive(!1));
        ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon() || ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation() || !i.IsAllRoleDie ? i.GetAllRoleCanAddToTeam().CanAdd ? (e = i.RoleCountInRoleSlot, !i.Context.IsMultiInstanceDungeon && !TowerDefenceController_1.TowerDefenseController.CheckInUiFlow() || i.Context.IsInLimitRoleCount(e) ? ViewExtensionRegistry_1.ViewExtensionRegistry.CollectEnterGate(this.tOv).Ok ? t.SetSelfInteractive(!0) : t.SetSelfInteractive(!1) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[BattleTeam2D] 角色人数不符合要求"); t.SetSelfInteractive(!1))) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[BattleTeam2D] 未通过副本条件检测"); t.SetSelfInteractive(!1)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[BattleTeam2D] 全角色已死亡"); t.SetSelfInteractive(!1))
    }
    Ore()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshBattleRoleSlot; this.iOv)
    }
    kre()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshBattleRoleSlot; this.iOv)
    }
    IsAllowClose()
    {
        return !0
    }
    j4t(e)
    {
        UiManager_1.UiManager.IsViewShow("TeamRoleSelectView") || (ModelManager_1.ModelManager.BattleTeamModel.Context.IsMultiInstanceDungeon && OnlineController_1.OnlineController.MatchChangePlayerUiStateRequest(Protocol_1.Aki.Protocol.G5s.Proto_Selecting), UiManager_1.UiManager.OpenView("TeamRoleSelectView"; this.GetRoleSelectViewData()))
    }
    GetRoleSelectViewData()
    {
        var e = ModelManager_1.ModelManager.BattleTeamModel;
        t = e.GetRoleList();
        i = e.GetSlot(this.EditPosition)?.RoleData?.ConfigId;
        i = new TeamRoleSelectView_1.TeamRoleSelectViewData(this.rOv(), i ?? 0, t; this.OnEnsureFormation; this.O4t; this.EditPosition);
        r = (i.SetGetConfirmButtonEnableFunction(e => this.Validator.IsConfirmButtonEnable(e, FormationValidators_1.FORMATION_ID_NONE; this.EditPosition)); i.SetGetConfirmButtonTextFunction(e => this.Validator.GetConfirmButtonTextId(e, FormationValidators_1.FORMATION_ID_NONE; this.EditPosition)); i.SetHideFinishCallBack(this.P4t), e.Context.IsMultiInstanceDungeon && i.SetOtherTeamSlotData(ModelManager_1.ModelManager.BattleTeamModel.GetAllSlots()); i.SetConfirmCheckFunction(e => this.Validator.ConfirmCheck(e, FormationValidators_1.FORMATION_ID_NONE; this.EditPosition)); i.IsNeedRevive = e => this.Validator.IsNeedRevive(e, FormationValidators_1.FORMATION_ID_NONE); i.CanJoinTeam = e => this.Validator.CanJoinTeam(e, FormationValidators_1.FORMATION_ID_NONE); i.CanUseSpecialTrialRole = this.CanUseSpecialTrailRole, []);
        o = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        for (const a of e.GetAllSlots())
        {
            var n = a.RoleData;
            !n || e.Context.IsMultiInstanceDungeon && n.PlayerId !== o || r.push(n.ConfigId)
        }
        return i.FormationRoleList = r, i
    }
    rOv()
    {
        return ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation() ? 29 : ModelManager_1.ModelManager.WeeklyRogueModel.IsWeeklyRogueOpen() ? 39 : 4
    }
    Rd1()
    {
        var e = ModelManager_1.ModelManager.BattleTeamModel.Context;
        return 33 === e.GetDungeonConfig()?.InstSubType || ModelManager_1.ModelManager.GameModeModel.IsMulti || !e.GetFightFormation()?.ChooseRole
    }
    async CreateAllFormationButtons()
    {
        this.Rd1() ? this.GetItem(12).SetUIActive(!1) : await super.CreateAllFormationButtons()
    }
    IsCurrentTab(e)
    {
        return !1
    }
    mGe(t)
    {
        var e = ModelManager_1.ModelManager.BattleTeamModel;
        i = this.GetText(16);
        let r = void 0;
        if (this.OpenParam?.IsHideTitle) this.GetItem(24).SetUIActive(!1);
        else
        {
            if (t)
            {
                var t = ModelManager_1.ModelManager.TowerModel.CurrentSelectFloor;
                o = ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(t);
                t = ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerAreaName(t);
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(16), "Text_TowerAreaFloor_Text", t, o.Floor);
                r = o.RecommendElement
            }
            else
            {
                t = e.Context.GetDungeonConfig();
                if (t)
                {
                    let e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.MapName) ?? "";
                    r = t.RecommendElement, ModelManager_1.ModelManager.GameModeModel.IsMulti && (e += ModelManager_1.ModelManager.OnlineModel.GetMultiInstanceRecommendLevelText(t.Id)), i?.SetText(e)
                }
            }
            this.Jqv?.RefreshElements(r)
        }
    }
    p4t()
    {
        this.Jqv?.UpdateRecommendLevel(this.$Xy())
    }
    jXy()
    {
        var e;
        t = this.GetSprite(31);
        t && (TowerDefenceController_1.TowerDefenseController.CheckInUiFlow() ? (e = TowerDefenceController_1.TowerDefenseController.CheckNeedSurvivalWarning(); t.SetUIActive(e), e && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(32), "TowerDefence_Survive_WarnText")) : t.SetUIActive(!1))
    }
    $Xy()
    {
        return !TowerDefenceController_1.TowerDefenseController.CheckInUiFlow() || !TowerDefenceController_1.TowerDefenseController.CheckNeedSurvivalWarning()
    }
    GetGuideUiItemAndUiItemForShowEx(t)
    {
        if (!(t.length < 1))
        {
            var e = t[0];
            if (e.includes("FirstSelf"))
            {
                var i = ModelManager_1.ModelManager.BattleTeamModel;
                for (let e = 0; e < SceneTeamDefine_1.SCENE_TEAM_MAX_NUM; e++)
                    if (i.GetSlot(e + 1)?.RoleData?.IsSelf) return this.Presenter.RoleSlots[e]?.GetGuideUiItemAndUiItemForShowEx(t)
            }
            return e.includes("FirstDangoSlot") ? this.Presenter.RoleSlots[0]?.GetGuideUiItemAndUiItemForShowEx(t) : void 0
        }
    }
}
exports.BattleTeam2D = BattleTeam2D;
class RecommendElementComponent
{
    constructor(e, t, i, r)
    {
        this.oOv = e;
        this.nOv = t;
        this.aho = i;
        this.sOv = r;
        this.aOv = []
    }
    RefreshElements(e)
    {
        if (!e || e.length <= 0) this.oOv.SetUIActive(!1);
        else
        {
            this.oOv.SetUIActive(!0);
            for (const i of e)
            {
                var t = LguiUtil_1.LguiUtil.CopyItem(this.aho; this.nOv);
                this.aOv.push(new MiniElementItem_1.MiniElementItem(i, t; t.GetOwner()))
            }
            this.aho.SetUIActive(!1)
        }
    }
    UpdateRecommendLevel(e)
    {
        var t = ModelManager_1.ModelManager.BattleTeamModel;
        i = ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId;
        !i || -1 !== ModelManager_1.ModelManager.TowerModel.CurrentSelectFloor || t.Context.IsMultiInstanceDungeon ? this.sOv.SetUIActive(!1) : (t = ModelManager_1.ModelManager.InstanceDungeonModel.CheckPrewarFormationAverageLowLevel(i); this.sOv.SetUIActive(t && e))
    }
    Destroy()
    {
        for (const e of this.aOv) e.Destroy();
        this.aOv.length = 0
    }
}
//# sourceMappingURL=BattleTeam2D.js.map
