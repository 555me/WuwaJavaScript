"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefenseLevelView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
UiManager_1 = require("../../../Ui/UiManager");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
CommonTabComponentData_1 = require("../../Common/TabComponent/CommonTabComponentData");
TabComponentWithCaptionItem_1 = require("../../Common/TabComponent/TabComponentWithCaptionItem");
InstanceDungeonMatchingCountDown_1 = require("../../InstanceDungeon/InstanceDungeonMatchingCountDown");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
TowerDefenceController_1 = require("../TowerDefenceController");
TowerDefenceDefine_1 = require("../TowerDefenceDefine");
TowerDefenceLevelDetailPanel_1 = require("./TowerDefenceLevelDetailPanel");
NORMAL_INDEX_UNCHECKED_COLOR = "a6bdca";
NORMAL_INDEX_CHECKED_COLOR = "182b34";
NORMAL_TITLE_UNCHECKED_COLOR = "adc2cd";
NORMAL_TITLE_CHECKED_COLOR = "182b34";
NORMAL_DESC_UNCHECKED_COLOR = "5d6e77";
NORMAL_DESC_CHECKED_COLOR = "6a7b84";
HARD_INDEX_UNCHECKED_COLOR = "e9d7da";
HARD_INDEX_CHECKED_COLOR = "e9d7da";
HARD_TITLE_UNCHECKED_COLOR = "ddc7cb";
HARD_TITLE_CHECKED_COLOR = "ffffff";
HARD_DESC_UNCHECKED_COLOR = "dfe8ec66";
HARD_DESC_CHECKED_COLOR = "ffffff7f";
SUB_NORMAL_TITLE_UNCHECKED_COLOR = "adc2cd";
SUB_NORMAL_TITLE_CHECKED_COLOR = "182b34";
SUB_NORMAL_DESC_UNCHECKED_COLOR = "5d6e77";
SUB_NORMAL_DESC_CHECKED_COLOR = "182b34";
SUB_HARD_TITLE_UNCHECKED_COLOR = "dad1cc";
SUB_HARD_TITLE_CHECKED_COLOR = "dad1cc";
SUB_HARD_DESC_UNCHECKED_COLOR = "dad1cc7f";
SUB_HARD_DESC_CHECKED_COLOR = "dad1cc7f";
MATCHING_ITEM_OFFSET = -98;
class TowerDefenseGroupData
{
    constructor()
    {
        this.GroupId = 0;
        this.SubStageIds = [];
        this.OnClickSubLevel = () =>
        {};
        this.IsSelectedGetter = () => !1
    }
}
class TowerDefenseSubLevelData
{
    constructor()
    {
        this.StageId = 0;
        this.OnClickCb = () =>
        {};
        this.IsSelectedGetter = () => !1
    }
}
class TowerDefenseLevelView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.Qyi = void 0;
        this.JhC = void 0;
        this.cs1 = void 0;
        this.MQv = void 0;
        this.$pt = void 0;
        this.Pth = void 0;
        this.EQv = 0;
        this.B1y = "";
        this.YYe = () =>
        {
            this.cs1?.RefreshChallengeBtnMatchingState();
            this.Pth?.PlayAnimation("Start");
            this.Pth?.BindOnStopTimer(() => 1 !== ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetMatchingState());
            this.Vli()
        };
        this.$Ye = () =>
        {
            switch (this.cs1?.RefreshChallengeBtnMatchingState(), ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetMatchingState())
            {
                case 2:
                    this.Pth?.PlayAnimation("Finish"), UiManager_1.UiManager.OpenView("OnlineInstanceMatchTips");
                    break;
                case 0:
                    this.Pth?.PlayAnimation("Close");
                    break;
                case 1:
                    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById("MatchingOtherCancel");
                    this.Pth?.PlayAnimation("Start");
                    this.Vli();
                    break;
                case 4:
                    this.Pth?.SetUiActive(!1);
                    ModelManager_1.ModelManager.EditBattleTeamModel.InstanceMultiEnter = !0, UiManager_1.UiManager.IsViewOpen("InstanceDungeonMonsterPreView") && UiManager_1.UiManager.CloseView("InstanceDungeonMonsterPreView"), ControllerHolder_1.ControllerHolder.EditBattleTeamController.PlayerOpenEditBattleTeamView(ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetMatchingId(), !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnEnterTeam)
            }
        };
        this.IQv = e =>
        {
            var t;
            e <= 0 || e === this.EQv || (this.EQv = e; t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(e)?.InstanceId ?? 0; ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SelectInstanceId = t, ModelManager_1.ModelManager.TowerDefenseModel.SetLevelHasClickByInstanceId(t); this.JhC?.GetScrollItemList().forEach(e =>
            {
                e.RefreshSelectionVisual(), e.RefreshRedDot()
            }); this.cs1?.SetUiActive(!0); this.cs1?.RefreshItem(t); this.zW1(e); this.$pt?.StopSequenceByKey("Switch"); this.$pt?.PlayLevelSequenceByName("Switch"))
        };
        this.TQv = e => e === this.EQv
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIItem], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]]
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMatchingChange; this.$Ye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMatchingBegin; this.YYe)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMatchingChange; this.$Ye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMatchingBegin; this.YYe)
    }
    async OnBeforeStartAsync()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.Id;
        e = (await TowerDefenceController_1.TowerDefenseController.RequestSelfRankData(e); this.JhC = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), () => new TowerDefenseLevelItem; this.GetItem(3).GetOwner()), []);
        t = new CommonTabComponentData_1.CommonTabComponentData(() =>
        {}, () =>
        {}, () =>
        {});
        t = (this.Qyi = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(1), t, () =>
        {
            this.CloseMe()
        }, !0), e.push(this.Qyi.CreateThenShowByActorAsync(this.GetItem(1).GetOwner())); this.cs1 = new TowerDefenceLevelDetailPanel_1.TowerDefenseLevelDetailPanel, e.push(this.cs1.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())); this.MQv = new TowerDefenseRewardEntranceItem, e.push(this.MQv.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())); this.Pth = new InstanceDungeonMatchingCountDown_1.InstanceDungeonMatchingCountDown, e.push(this.Pth.CreateByResourceIdAsync("UiItem_OnlineApplyUILayer_Prefab"; this.GetItem(1))), await Promise.all(e); this.Pth.GetOriginalItem()?.SetAnchorOffsetY(MATCHING_ITEM_OFFSET); this.Pth.SetUiActive(!1); this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()); this.Qyi.SetTabRootActive(!1); this.Qyi.SetTabComponentShowState(!1); this.Qyi.SetHelpButtonShowState(!1); this.Qyi.SetTitle(TowerDefenceController_1.TowerDefenseController.GetActivitySubViewTitle()); this.yLv());
        e = (this.EQv = TowerDefenceController_1.TowerDefenseController.GetDefaultSelectStageId(), await this.JhC.RefreshByDataAsync(t, !0); this.diy(t); this.MQv.RefreshItem(), 0 < this.EQv);
        this.cs1.SetUiActive(e), e && (t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(this.EQv)?.InstanceId ?? 0; ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SelectInstanceId = t; this.cs1.RefreshItem(t), ModelManager_1.ModelManager.TowerDefenseModel.SetLevelHasClickByInstanceId(t); this.JhC.GetScrollItemList().forEach(e =>
        {
            e.RefreshRedDot()
        }); this.zW1(this.EQv))
    }
    OnBeforeShow()
    {
        this.MQv?.RefreshItem()
    }
    OnAfterShow()
    {
        this.Pth.BindOnClickBtnCancelMatching(() =>
        {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.CancelMatchRequest()
        });
        this.Pth.BindOnAfterCloseAnimation(e =>
        {
            "Close" === e && this.Pth?.SetUiActive(!1)
        });
        1 === ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetMatchingState() && (this.Pth?.PlayAnimation("Start"); this.Pth.StartTimer())
    }
    OnBeforeDestroy()
    {
        1 === ModelManager_1.ModelManager.InstanceDungeonEntranceModel.GetMatchingState() && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById("MatchingBackground");
        this.$pt?.Clear();
        ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SelectInstanceId = 0, TowerDefenceController_1.TowerDefenseController.SetIsUiFlowOpen(!1);
        this.Pth = void 0
    }
    Vli()
    {
        this.Pth.SetMatchingTime(0);
        this.Pth.StartTimer()
    }
    OnTick(e)
    {
        this.JhC?.GetScrollItemList().forEach(e =>
        {
            e.RefreshOnTick()
        })
    }
    yLv()
    {
        var e = ModelManager_1.ModelManager.TowerDefenseModel.PhantomMessageCache.StageListCache;
        if (!e) return [];
        var t = new Map;
        for (const s of e)
        {
            var i = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(s.Id);
            if (i)
            {
                let e = t.get(i.GroupId);
                e || (e = [], t.set(i.GroupId, e)), e.push(s.Id)
            }
        }
        const r = [];
        return t.forEach((e, t) =>
        {
            e.sort((e, t) => this.RQv(e, t));
            var i = new TowerDefenseGroupData;
            i.GroupId = t;
            i.SubStageIds = e;
            i.OnClickSubLevel = this.IQv;
            i.IsSelectedGetter = this.TQv, r.push(i)
        }), r
    }
    RQv(e, t)
    {
        e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(e);
        t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(t);
        return e.Difficulty !== t.Difficulty ? e.Difficulty - t.Difficulty : e.SortId - t.SortId
    }
    zW1(e)
    {
        e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(e)?.BgPath ?? "";
        e && e !== this.B1y && (this.B1y = e; this.SetTextureByPath(e; this.GetTexture(0)))
    }
    diy(e)
    {
        this.EQv <= 0 || (e = e.findIndex(e => e.SubStageIds.includes(this.EQv))) < 0 || (e = this.JhC?.GetItemByIndex(e)) && this.GetScrollViewWithScrollbar(2).ScrollToTopLater(e, !1)
    }
}
exports.TowerDefenseLevelView = TowerDefenseLevelView;
class TowerDefenseLevelItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Imf = void 0;
        this.LQv = !1;
        this.wQv = !1;
        this.bQv = !1;
        this.Pe = void 0;
        this.kqe = e =>
        {
            var t, i;
            this.PQv() ? this.RefreshSelectionVisual() : (t = this.GetExtendToggle(0); this.wQv ? this.AQv() ? t?.SetToggleStateForce(1, !1) : 0 < (i = this.Pe?.SubStageIds[0] ?? 0) && this.Pe.OnClickSubLevel(i) : this.AQv() ? (this.bQv = !this.bQv, t?.SetToggleStateForce(this.bQv ? 1 : 0, !1); this.UQv(this.bQv)) : (this.bQv = !0, 0 < (i = this.DQv()) && this.Pe.OnClickSubLevel(i)))
        };
        this.gke = () => !this.PQv();
        this.yMa = () =>
        {
            var e;
            this.PQv() && (e = this.wQv ? TowerDefenceDefine_1.LEVEL_TEXT_BOSS_RUSH_LOCKED : TowerDefenceDefine_1.LEVEL_TEXT_LEVEL_LOCKED_TIP, ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(e))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UITexture], [5, UE.UIText], [6, UE.UIText], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIVerticalLayout], [12, UE.UIItem], [13, UE.UIExtendToggleTextureTransition], [14, UE.UIExtendToggleTextTransition], [15, UE.UIExtendToggleTextTransition], [16, UE.UITexture], [17, UE.UIExtendToggleTextureTransition]];
        this.BtnBindInfo = [[0;
this.kqe]]
    }
    OnStart()
    {
        var e = this.GetExtendToggle(0);
        e?.CanExecuteChange.Bind(this.gke), e?.OnUndeterminedClicked.Add(this.yMa)
    }
    Refresh(e)
    {
        this.Pe = e;
        this.xQv(e);
        this.wQv ? this.UQv(!1) : (this.Imf || (this.Imf = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(11), () => new TowerDefenseSubLevelItem; this.GetItem(12).GetOwner())); this.Imf.RefreshByData(this.BQv(e)); this.bQv = this.AQv());
        this.RefreshSelectionVisual()
    }
    RefreshSelectionVisual()
    {
        var e = this.PQv();
        t = this.AQv();
        i = this.GetExtendToggle(0);
        this.wQv ? e ? i?.SetToggleStateForce(2, !1) : i?.SetToggleStateForce(t ? 1 : 0, !1) : (t || (this.bQv = !1), e ? i?.SetToggleStateForce(2, !1) : i?.SetToggleStateForce(t && this.bQv ? 1 : 0, !1); this.UQv(t && this.bQv); this.Imf?.GetLayoutItemList().forEach(e =>
        {
            e.RefreshSelectionVisual()
        }))
    }
    RefreshRedDot()
    {
        var e;
        this.Pe && (e = this.Pe.SubStageIds.some(e =>
        {
            e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(e)?.InstanceId ?? 0;
            return ModelManager_1.ModelManager.TowerDefenseModel.CheckTowerDefenseInstanceHasRedDot(e)
        }); this.GetItem(10)?.SetUIActive(e); this.Imf?.GetLayoutItemList().forEach(e =>
        {
            e.RefreshRedDot()
        }))
    }
    PQv()
    {
        return !this.Pe || !this.Pe.SubStageIds.some(e => TowerDefenceController_1.TowerDefenseController.CheckStageUnlockById(e))
    }
    AQv()
    {
        return !!this.Pe && this.Pe.SubStageIds.some(e => this.Pe.IsSelectedGetter(e))
    }
    RefreshOnTick()
    {
        var e, t;
        this.Pe && !this.wQv && ((t = (e = this.Pe.SubStageIds).some(e => TowerDefenceController_1.TowerDefenseController.CheckStageUnlockById(e))) !== this.LQv ? this.Refresh(this.Pe) : t || this.Iwn(e, !1))
    }
    xQv(e)
    {
        var t = e.SubStageIds;
        e = (this.wQv = 0 < t.length && ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(t[0]).BossRush; this.GetItem(1)?.SetUIActive(!this.wQv); this.GetItem(2)?.SetUIActive(this.wQv), ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTitleConfig(e.GroupId));
        e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), e?.CommonText ?? ""), ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(TowerDefenseLevelItem.GQv(this.DisplayIndex + 1)));
        i = this.GetTexture(4);
        r = this.GetTexture(16);
        i?.SetUIActive(!this.wQv), r?.SetUIActive(this.wQv);
        this.TrySetTextureByPath(e; this.wQv ? r : i);
        this.kQv();
        this.wQv ? this.qQv(t[0]) : this.OQv(t)
    }
    kQv()
    {
        var e = this.wQv;
        t = this.GetUiExtendToggleTextureTransition(e ? 17 : 13);
        t = (t && this.FQv(t, e ? HARD_INDEX_UNCHECKED_COLOR : NORMAL_INDEX_UNCHECKED_COLOR, e ? HARD_INDEX_CHECKED_COLOR : NORMAL_INDEX_CHECKED_COLOR); this.GetUiExtendToggleTextTransition(14));
        t = (t && this.NQv(t, e ? HARD_TITLE_UNCHECKED_COLOR : NORMAL_TITLE_UNCHECKED_COLOR, e ? HARD_TITLE_CHECKED_COLOR : NORMAL_TITLE_CHECKED_COLOR); this.GetUiExtendToggleTextTransition(15));
        t && this.NQv(t, e ? HARD_DESC_UNCHECKED_COLOR : NORMAL_DESC_UNCHECKED_COLOR, e ? HARD_DESC_CHECKED_COLOR : NORMAL_DESC_CHECKED_COLOR)
    }
    FQv(e, t, i)
    {
        var r = e.TransitionColors;
        t = UE.Color.FromHex(t);
        i = UE.Color.FromHex(i);
        r.UnCheckedUnHoverColor = t;
        r.UnCheckedHoverColor = t;
        r.UnCheckedPressedColor = t;
        r.CheckedUnHoverColor = i;
        r.CheckedHoverColor = i;
        r.CheckedPressedColor = i;
        e.TransitionColors = r
    }
    NQv(e, t, i)
    {
        var r = e.TransitionState;
        r.UnCheckUnHoverState = this.VQv(r.UnCheckUnHoverState, t);
        r.UnCheckHoverState = this.VQv(r.UnCheckHoverState, t);
        r.UnCheckPressedState = this.VQv(r.UnCheckPressedState, t);
        r.CheckUnHoverState = this.VQv(r.CheckUnHoverState, i);
        r.CheckHoverState = this.VQv(r.CheckHoverState, i);
        r.CheckPressedState = this.VQv(r.CheckPressedState, i);
        e.TransitionState = r
    }
    VQv(e, t)
    {
        return e.bSetFontColor = !0;
        e.FontColor = UE.Color.FromHex(t), e
    }
    OQv(e)
    {
        var t = e.some(e => TowerDefenceController_1.TowerDefenseController.CheckStageUnlockById(e));
        i = e.some(e =>
        {
            e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(e)?.InstanceId ?? 0;
            return ModelManager_1.ModelManager.TowerDefenseModel.CheckTowerDefenseInstanceHasRedDot(e)
        });
        r = !(this.LQv = t);
        this.GetItem(8)?.SetUIActive(r);
        this.GetItem(9)?.SetUIActive(!1);
        this.GetItem(7)?.SetUIActive(!r);
        this.GetItem(10)?.SetUIActive(i);
        this.Iwn(e, t)
    }
    qQv(e)
    {
        this.LQv = !1;
        var t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(e)?.InstanceId ?? 0;
        i = TowerDefenceController_1.TowerDefenseController.CheckStageUnlockById(e);
        t = ModelManager_1.ModelManager.TowerDefenseModel.CheckTowerDefenseInstanceHasRedDot(t);
        t = (this.GetItem(8)?.SetUIActive(!i); this.GetItem(9)?.SetUIActive(!1); this.GetItem(7)?.SetUIActive(!1); this.GetItem(10)?.SetUIActive(t); this.GetText(6));
        t && (i ? LguiUtil_1.LguiUtil.SetLocalTextNew(t, "TowerDefence_GPint", TowerDefenceController_1.TowerDefenseController.GetRecordByStageId(e)) : (i = TowerDefenceController_1.TowerDefenseController.BuildStageLockedHintById(e)) ? LguiUtil_1.LguiUtil.SetLocalTextNew(t, i.TextId, ...i.Args ?? []) : LguiUtil_1.LguiUtil.SetLocalTextNew(t, TowerDefenceDefine_1.LEVEL_TEXT_BOSS_RUSH_LOCKED))
    }
    Iwn(e, t)
    {
        var i = this.GetText(6);
        i && (t ? (t = e.filter(e => TowerDefenceController_1.TowerDefenseController.CheckStagePassedById(e)).length; i.SetText(t + "/" + e.length)) : (e = 0 < (t = 0 < e.length ? ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(e[0])?.InstanceId ?? 0 : 0) ? TowerDefenceController_1.TowerDefenseController.BuildInstanceCountDownText(t) : void 0; i.SetText(e ?? "")))
    }
    static GQv(e)
    {
        e = Math.max(1, e);
        return "T_ComRomeText_" + (e < 10 ? "0" + e : "" + e)
    }
    BQv(i)
    {
        return i.SubStageIds.map(e =>
        {
            var t = new TowerDefenseSubLevelData;
            return t.StageId = e;
            t.OnClickCb = i.OnClickSubLevel;
            t.IsSelectedGetter = i.IsSelectedGetter, t
        })
    }
    DQv()
    {
        var e;
        return this.Pe ? (e = this.Pe.SubStageIds).find(e => 1 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(e).Difficulty) ?? e[0] ?? 0 : 0
    }
    UQv(e)
    {
        this.GetVerticalLayout(11)?.RootUIComp.SetUIActive(e)
    }
}
class TowerDefenseSubLevelItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.kqe = e =>
        {
            this.Pe && (TowerDefenceController_1.TowerDefenseController.CheckStageSelectableById(this.Pe.StageId) ? this.Pe.IsSelectedGetter(this.Pe.StageId) ? this.GetExtendToggle(0)?.SetToggleStateForce(1, !1) : this.Pe.OnClickCb(this.Pe.StageId) : this.RefreshSelectionVisual())
        };
        this.gke = () => !!this.Pe && TowerDefenceController_1.TowerDefenseController.CheckStageSelectableById(this.Pe.StageId);
        this.yMa = () =>
        {
            this.Pe && !TowerDefenceController_1.TowerDefenseController.CheckStageSelectableById(this.Pe.StageId) && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(TowerDefenceDefine_1.LEVEL_TEXT_LEVEL_LOCKED_TIP)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIExtendToggleTextTransition], [9, UE.UIExtendToggleTextTransition]];
        this.BtnBindInfo = [[0;
this.kqe]]
    }
    OnStart()
    {
        var e = this.GetExtendToggle(0);
        e?.CanExecuteChange.Bind(this.gke), e?.OnUndeterminedClicked.Add(this.yMa)
    }
    Refresh(e)
    {
        this.Pe = e;
        var t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(e.StageId);
        i = 1 === t.Difficulty;
        r = (this.GetItem(1)?.SetUIActive(i); this.GetItem(2)?.SetUIActive(!i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), i ? TowerDefenceDefine_1.LEVEL_TEXT_DIFFICULTY_NORMAL : TowerDefenceDefine_1.LEVEL_TEXT_DIFFICULTY_HARD), TowerDefenceController_1.TowerDefenseController.CheckStageUnlockById(e.StageId));
        s = TowerDefenceController_1.TowerDefenseController.CheckStagePassedById(e.StageId);
        t = (this.GetItem(5)?.SetUIActive(!r); this.GetItem(6)?.SetUIActive(r && s), t?.InstanceId ?? 0);
        t = (this.GetItem(7)?.SetUIActive(ModelManager_1.ModelManager.TowerDefenseModel.CheckTowerDefenseInstanceHasRedDot(t)); this.GetText(4));
        t && (i ? r ? LguiUtil_1.LguiUtil.SetLocalTextNew(t, "TowerDefence_GPint", TowerDefenceController_1.TowerDefenseController.GetRecordByStageId(e.StageId)) : (e = TowerDefenceController_1.TowerDefenseController.BuildStageLockedHintById(e.StageId)) ? LguiUtil_1.LguiUtil.SetLocalTextNew(t, e.TextId, ...e.Args ?? []) : LguiUtil_1.LguiUtil.SetLocalTextNew(t, TowerDefenceDefine_1.LEVEL_TEXT_SUB_LEVEL_LOCKED) : this.miy(t, r, s));
        this.kQv(i);
        this.RefreshSelectionVisual()
    }
    miy(e, t, i)
    {
        t ? i ? LguiUtil_1.LguiUtil.SetLocalTextNew(e, TowerDefenceDefine_1.LEVEL_TEXT_SUB_LEVEL_PASSED) : LguiUtil_1.LguiUtil.SetLocalTextNew(e, TowerDefenceDefine_1.LEVEL_TEXT_SUB_LEVEL_UNPASSED) : LguiUtil_1.LguiUtil.SetLocalTextNew(e, TowerDefenceDefine_1.LEVEL_TEXT_SUB_LEVEL_LOCKED)
    }
    kQv(e)
    {
        var t = this.GetUiExtendToggleTextTransition(8);
        t = (t && this.NQv(t, e ? SUB_NORMAL_TITLE_UNCHECKED_COLOR : SUB_HARD_TITLE_UNCHECKED_COLOR, e ? SUB_NORMAL_TITLE_CHECKED_COLOR : SUB_HARD_TITLE_CHECKED_COLOR); this.GetUiExtendToggleTextTransition(9));
        t && this.NQv(t, e ? SUB_NORMAL_DESC_UNCHECKED_COLOR : SUB_HARD_DESC_UNCHECKED_COLOR, e ? SUB_NORMAL_DESC_CHECKED_COLOR : SUB_HARD_DESC_CHECKED_COLOR)
    }
    NQv(e, t, i)
    {
        var r = e.TransitionState;
        r.UnCheckUnHoverState = this.VQv(r.UnCheckUnHoverState, t);
        r.UnCheckHoverState = this.VQv(r.UnCheckHoverState, t);
        r.UnCheckPressedState = this.VQv(r.UnCheckPressedState, t);
        r.CheckUnHoverState = this.VQv(r.CheckUnHoverState, i);
        r.CheckHoverState = this.VQv(r.CheckHoverState, i);
        r.CheckPressedState = this.VQv(r.CheckPressedState, i);
        e.TransitionState = r
    }
    VQv(e, t)
    {
        return e.bSetFontColor = !0;
        e.FontColor = UE.Color.FromHex(t), e
    }
    RefreshSelectionVisual()
    {
        var e, t;
        this.Pe && (e = this.GetExtendToggle(0), TowerDefenceController_1.TowerDefenseController.CheckStageSelectableById(this.Pe.StageId) ? (t = this.Pe.IsSelectedGetter(this.Pe.StageId), e?.SetToggleStateForce(t ? 1 : 0, !1)) : e?.SetToggleStateForce(2, !1))
    }
    RefreshRedDot()
    {
        var e;
        this.Pe && (e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(this.Pe.StageId)?.InstanceId ?? 0; this.GetItem(7)?.SetUIActive(ModelManager_1.ModelManager.TowerDefenseModel.CheckTowerDefenseInstanceHasRedDot(e)))
    }
}
class TowerDefenseRewardEntranceItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.R2e = () =>
        {
            TowerDefenceController_1.TowerDefenseController.HandleOnClickReward()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UISprite], [2, UE.UIText], [3, UE.UIText], [4, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.R2e]]
    }
    RefreshItem()
    {
        this.GetItem(4)?.SetUIActive(TowerDefenceController_1.TowerDefenseController.CheckHasReward()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "TowerDefence_PintDesc");
        this.GetText(3)?.SetText(TowerDefenceController_1.TowerDefenseController.BuildTotalScoreContent());
        this.GetSprite(1)?.SetFillAmount(TowerDefenceController_1.TowerDefenseController.GetTotalScoreProgress())
    }
}
//# sourceMappingURL=TowerDefenceLevelView.js.map
