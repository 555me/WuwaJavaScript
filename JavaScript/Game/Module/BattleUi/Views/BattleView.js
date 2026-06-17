"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Stats_1 = require("../../../../Core/Common/Stats"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventCSharpBridge_1 = require("../../../Common/Event/EventCSharpBridge"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    DangoWorldMainPanel_1 = require("../../Dango/DangoAbyss/View/DangoWorldMainPanel"),
    BottomPanel_1 = require("./BattleChildViewPanel/BottomPanel"),
    CenterPanel_1 = require("./BattleChildViewPanel/CenterPanel"),
    ChatPanel_1 = require("./BattleChildViewPanel/ChatPanel"),
    FormationPanel_1 = require("./BattleChildViewPanel/FormationPanel"),
    GamepadSkillButtonPanel_1 = require("./BattleChildViewPanel/GamepadSkillButtonPanel"),
    MissionPanel_1 = require("./BattleChildViewPanel/MissionPanel"),
    PositionPanel_1 = require("./BattleChildViewPanel/PositionPanel"),
    ScorePanel_1 = require("./BattleChildViewPanel/ScorePanel"),
    SkillButtonPanel_1 = require("./BattleChildViewPanel/SkillButtonPanel"),
    TopPanel_1 = require("./BattleChildViewPanel/TopPanel"),
    BattleViewProxy_1 = require("./BattleViewProxy"),
    BossStatePanel_1 = require("./BossState/BossStatePanel"),
    FormationUnitNodeHandle_1 = require("./FormationUnitNode/FormationUnitNodeHandle"),
    FullScreenPanel_1 = require("./FullScreenPanel"),
    BattleHeadStatePanel_1 = require("./HeadState/BattleHeadStatePanel"),
    PartStatePanel_1 = require("./PartStatePanel"),
    SceneItemDurabilityStatePanel_1 = require("./SceneItemDurabilityState/SceneItemDurabilityStatePanel"),
    CHECK_DESTROY_TIME = 5e3;
class BattleView extends UiTickViewBase_1.UiTickViewBase {
        constructor() {
            super(...arguments), this.Vot = void 0, this.nnC = void 0, this.sza = void 0, this.aza = void 0, this
                .Hot = void 0, this.jot = void 0, this.gp1 = void 0, this.bG0 = void 0, this.PG0 = !1, this.hza = !
                1, this.Wot = !1, this.Kot = new Map, this.Qot = [], this.Xot = new UE.Vector, this.Yot = void 0,
                this.Jot = !1, this.EEl = !1, this.iNu = void 0, this.Proxy = new BattleViewProxy_1.BattleViewProxy,
                this.zot = void 0, this.Zot = () => {
                    this.Proxy.HeadStatePanel.RefreshCurrentRole()
                }, this.ert = () => {
                    var t = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
                    t?.RoleConfig && this.trt(2 === t.RoleConfig.RoleType)
                }, this.IEl = () => {
                    ControllerHolder_1.ControllerHolder.BattleUiControl.TryClosePureMode()
                }, this.fHe = () => {
                    this.Proxy.HeadStatePanel.RefreshCurrentRole()
                }, this.irt = () => {
                    this.IsShow && this.SetActive(!0)
                }, this.Jpe = (t, e, i) => {
                    e?.Valid && (this.Proxy.HeadStatePanel.OnCreateEntity(e.Entity), this.Vot.OnCreateEntity(e
                        .Entity), this.nnC?.OnCreateEntity(e))
                }, this.zpe = (t, e) => {
                    e?.Valid && (this.Proxy.HeadStatePanel.OnRemoveEntity(e.Entity), this.Vot
                        .DestroyPartStateFromRole(e.Entity))
                }, this.XWC = -1, this.FJe = t => {
                    var e = this.ort(6)
                        .GetRootItem(),
                        i = (Info_1.Info.IsInTouch() ? this.ort(5) : this.ort(7))
                        .GetRootItem(),
                        s = e.GetHierarchyIndex(),
                        i = i.GetHierarchyIndex();
                    t && s <= i ? (this.Yot = s, e.SetHierarchyIndex(i)) : void 0 !== this.Yot && (e
                            .SetHierarchyIndex(this.Yot), this.Yot = void 0), Log_1.Log.CheckInfo() && Log_1.Log
                        .Info("BattleUiSet", 37, "轮盘界面显隐，调整摇杆面板层级", ["bVisible", t])
                }, this.Yoh = () => {
                    for (const t of this.Kot.values()) void 0 !== t && t.OnSeamlessTravelFinish()
                }, this.rrt = t => {
                    AudioSystem_1.AudioSystem.PostEvent(t)
                }, this.KHa = t => {
                    this.RootItem?.SetAlpha(t)
                }, this.TEl = () => {
                    this.LEl()
                }, this.AG0 = (t, e, i, s, n) => {
                    var h;
                    this.bG0 ? this.bG0.OnEnableSceneItemDurabilityUI(t, e, i, s, n) : e && !this.PG0 && (this
                        .PG0 = !0, h = this.GetItem(0), this.bG0 = new SceneItemDurabilityStatePanel_1
                        .SceneItemDurabilityStatePanel, this.bG0.OpenParam = 45, this.bG0
                        .CreateThenShowByResourceIdAsync("UiItem_LevelHpState_Prefab", h)
                        .then(() => {
                            this.PG0 = !1, this.IsDestroyOrDestroying || (this.Qot.push(this.bG0), this.bG0
                                .OnEnableSceneItemDurabilityUI(t, e, i, s, n))
                        }))
                }, this.fIl = (t, e) => {
                    0 === e && (this.EEl ? ControllerHolder_1.ControllerHolder.BattleUiControl.TryClosePureMode() :
                        ControllerHolder_1.ControllerHolder.BattleUiControl.TryOpenPureMode())
                }, this.XBo = () => {
                    Info_1.Info.IsInGamepad() ? this.Wot ? this.iNu?.OnInputControllerChange(this.sza, this.Hot) :
                        this.lza()
                        .then(() => {
                            this.IsDestroyOrDestroying || (this.Hot.ShowBattleChildViewPanel(), this.Hot
                                .RefreshOnDelayShow(), this.jot.ShowBattleChildViewPanel(), this.iNu
                                ?.OnInputControllerChange(this.sza, this.Hot))
                        }) : Info_1.Info.IsInKeyBoard() && (this.hza ? this.iNu?.OnInputControllerChange(this.sza,
                                this.Hot) : this._za()
                            .then(() => {
                                this.IsDestroyOrDestroying || (this.sza.ShowBattleChildViewPanel(), this.sza
                                    .RefreshOnDelayShow(), this.aza.ShowBattleChildViewPanel(), this.iNu
                                    ?.OnInputControllerChange(this.sza, this.Hot))
                            }))
                }, this.ttt = t => {
                    for (var [e, i] of this.Kot) 5 !== e && (t ? i.GetVisible() && i.GetRootItem()
                        .SetUIActive(!0) : i.GetRootItem()
                        .SetUIActive(!1))
                }, this.HJe = t => {
                    for (var [e, i] of this.Kot) 6 !== e && (t ? i.GetVisible() && i.GetRootItem()
                        .SetUIActive(!0) : i.GetRootItem()
                        .SetUIActive(!1))
                }, this._F_ = t => {
                    this.GetItem(1)
                        ?.SetUIActive(t), ModelManager_1.ModelManager.BattleUiModel.IsMissionPanelVisible = t
                }, this.Tla = () => {
                    var t = this.Kot.get(6);
                    return (t = t && t.GetExecutionItem()) ? [t, t] : void 0
                }, this.Lla = t => this.X70(t)
                ?.GetGuideItem(), this.FYC = t => this.X70(t)
                ?.GetSpriteGuideItem(), this.NYC = t => this.X70(t)
                ?.GetTextureGuideItem(), this.Dla = e => {
                    var i = this.Kot.get(Number(e[0]))
                        ?.GetUiActorForGuide()
                        ?.GetComponentByClass(UE.GuideHookRegistry.StaticClass());
                    if (i) {
                        var s = e[2],
                            n = i.GuideHookComponents.Get(s),
                            n = (n || Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 16,
                                "战斗界面挂接组件(GuideHookRegistry)不存在该挂接点名称，请检查聚焦引导配置或挂接组件"), n.GetUIItem());
                        let t = e[1];
                        StringUtils_1.StringUtils.IsEmpty(t) && (t = s);
                        s = i.GuideHookComponents.Get(t), i = (s || Log_1.Log.CheckError() && Log_1.Log.Error(
                                "Guide", 16, "战斗界面挂接组件(GuideHookRegistry)不存在该挂接点（展示用）名称，请检查聚焦引导配置或挂接组件"), s
                            .GetUIItem());
                        return [n, i]
                    }
                    Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 16, "战斗界面挂接组件(GuideHookRegistry)缺失", ["步骤参数",
                        e
                    ])
                }, this.Ala = () => {
                    var t, e = this.ort(2);
                    if (e)
                        for (const i of e.GetFormationItemList())
                            if (!i.IsMyRole) return (t = i.GetRootItem()) ? [t, t] : void 0
                }, this.MF_ = t => {
                    return this.ort(5)
                        ?.GetGuideUiItemAndUiItemForShowEx(t)
                }, this.lB1 = t => this.gp1?.GetGuideUiItemAndUiItemForShowEx(t), this.Lq1 = t => {
                    var e = this.iNu?.GetLinkEnergyButton()
                        ?.GetRootItem();
                    return e ? [e, e] : void 0
                }, this.IK1 = t => {
                    return this.ort(1)
                        ?.GetGuideUiItemAndUiItemForShowEx(t)
                }, this.P3u = t => {
                    return this.ort(4)
                        ?.GetGuideUiItemAndUiItemForShowEx(t)
                }, this.x3u = t => {
                    return this.ort(5)
                        ?.GetGuideUiItemAndUiItemForShowEx(t)
                }, this.Idd = t => {
                    return this.ort(11)
                        ?.GetGuideUiItemAndUiItemForShowEx(t)
                }, this.sCd = t => this.iNu?.GetWeeklyRogueButton()
                ?.GetGuideUiItemAndUiItemForShowEx(t), this.Lhm = t => {
                    var e = this.iNu?.GetBattleTimeDilationButton()
                        ?.GetRootItem();
                    return e ? [e, e] : void 0
                }, this.F0m = t => {
                    return this.ort(5)
                        ?.GetGuideUiItemAndUiItemForShowEx(t)
                }, this.N0m = t => {
                    return this.ort(5)
                        ?.GetGuideUiItemAndUiItemForShowEx(t)
                }, this.V0m = t => {
                    return this.ort(5)
                        ?.GetGuideUiItemAndUiItemForShowEx(t)
                }, this.FDg = t => {
                    return this.ort(6)
                        ?.GetGuideUiItemAndUiItemForShowEx(t)
                }, this.YqC = t => {
                    return this.ort(5)
                        ?.GetGuideUiItemAndUiItemForShowEx(t)
                }, this.Ula = new Map([
                    ["Execution", this.Tla],
                    ["Skill", this.Lla],
                    ["Default", this.Dla],
                    ["Teammate", this.Ala],
                    ["FishingViewBtn", this.MF_],
                    ["DangoViewBtn", this.lB1],
                    ["LinkBtn", this.Lq1],
                    ["DangoMissionButton", this.IK1],
                    ["MoraleTempExp", this.P3u],
                    ["MoraleExp", this.x3u],
                    ["ScorePanel", this.Idd],
                    ["WeeklyRogueBtn", this.sCd],
                    ["TimeDilationBtn", this.Lhm],
                    ["HonamiStoryPlayerLevel", this.F0m],
                    ["HonamiStoryMapLevel", this.N0m],
                    ["HonamiStoryLeaveBtn", this.V0m],
                    ["MotorMobile", this.FDg],
                    ["FlagChallengeBuff", this.YqC],
                    ["FlagChallengePause", this.YqC],
                    ["FlagChallengeMapBar", this.YqC],
                    ["SkillSprite", this.FYC],
                    ["SkillTexture", this.NYC]
                ]), this.cah = (t, e, i, s) => {
                    this.Hot?.RefreshFormationCooldownExternal(t, e, i, s), this.sza
                        ?.RefreshFormationCooldownExternal(t, e, i, s)
                }
        }
        OnRegisterComponent() {
            this.ComponentRegisterInfos = [
                [0, UE.UIItem],
                [1, UE.UIItem],
                [2, UE.UIItem],
                [3, UE.UIItem],
                [4, UE.UIItem],
                [5, UE.UIItem],
                [6, UE.UIItem],
                [7, UE.UIItem],
                [8, UE.UIItem],
                [9, UE.UIItem],
                [10, UE.UIItem],
                [11, UE.UIItem],
                [14, UE.UIItem],
                [15, UE.UIItem],
                [16, UE.UIButtonComponent]
            ], Info_1.Info.IsInTouch() || (this.ComponentRegisterInfos.push([12, UE.UIItem]), this
                .ComponentRegisterInfos.push([13, UE.UIItem])), this.BtnBindInfo = [
                [16, this.IEl]
            ]
        }
        async OnBeforeStartAsync() {
            this.OpenParam = this.Proxy, this.Proxy.RegisterBattleView(this), await Promise.all([this.uza(), this
                    .art(), this.hrt(0, BossStatePanel_1.BossStatePanel, !0, 13), this.hrt(5, TopPanel_1
                        .TopPanel, !0, 46), this.hrt(4, BottomPanel_1.BottomPanel, !0, 11), this.hrt(1,
                        MissionPanel_1.MissionPanel, !0, 5), this.hrt(6, CenterPanel_1.CenterPanel, !0, 46),
                    this.hrt(7, ChatPanel_1.ChatPanel, !1, 6), this.hrt(8, FullScreenPanel_1.FullScreenPanel, !
                        0, 24), this.hrt(9, PositionPanel_1.PositionPanel, !0, 46), this.hrt(11, ScorePanel_1
                        .ScorePanel, !0, 25), this.xFc(), this.rNu(), this.qId()
                ]), this.lrt(), this._rt(), this.nnC = this.Kot.get(0), this.nnC?.InitializeBossBarList(), this.iNu
                .Init(this.sza, this.Hot), Info_1.Info.IsInTouch() || this.XBo(), this.Ore(), this.UiViewSequence
                .AddSequenceStartEvent("ShowView", this.irt), ModelManager_1.ModelManager.BattleUiModel
                .UpdateViewPortSize(), this.LEl()
        }
        async xFc() {
            var t, e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
            1 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)
                ?.WorldDungeonSubType && (e = this.GetItem(14), this.gp1 = new DangoWorldMainPanel_1
                    .DangoWorldMainPanel, t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                        "UiView_CelebrationPark"), await this.gp1.CreateByPathAsync(t, e), this.Qot.push(this.gp1))
        }
        Cp1() {
            var t = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
            1 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(t)
                ?.WorldDungeonSubType && (this.GetItem(4)
                    ?.SetUIActive(!1), ModelManager_1.ModelManager.BattleUiModel.ChildViewData?.SetChildVisible(10,
                        5, !1), ModelManager_1.ModelManager.BattleUiModel.ChildViewData?.SetChildVisible(10, 7, !1),
                    ModelManager_1.ModelManager.BattleUiModel.ChildViewData?.SetChildVisible(10, 8, !1))
        }
        async uza() {
            Info_1.Info.IsInGamepad() ? (this.GetItem(2)
                ?.SetUIActive(!1), this.GetItem(3)
                ?.SetUIActive(!1)) : this.hza || await this._za()
        }
        async _za() {
            this.hza = !0, this.sza = await this.hrt(2, FormationPanel_1.FormationPanel, !0, 7), this.aza =
                await this.hrt(3, SkillButtonPanel_1.SkillButtonPanel, !0, 9)
        }
        async art() {
            Info_1.Info.IsInGamepad() ? this.Wot || await this.lza() : (this.GetItem(12)
                ?.SetUIActive(!1), this.GetItem(13)
                ?.SetUIActive(!1))
        }
        async lza() {
            ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.RefreshButtonData(), this.Wot = !0, this
                .Hot = await this.hrt(12, FormationPanel_1.FormationPanel, !0, 8), this.Hot.SetIsGamepad(), this
                .jot = await this.hrt(13, GamepadSkillButtonPanel_1.GamepadSkillButtonPanel, !0, 10), this.EEl && (
                    this.Hot.RefreshPureMode(!0), this.jot.RefreshPureMode(!0))
        }
        OnTick(t) {
            BattleView.vJe.Start();
            for (const e of this.Qot) e.GetVisible() && e.OnTickBattleChildViewPanel(t);
            this.Proxy.HeadStatePanel.Tick(t), this.Vot.Tick(t), this.iNu?.Tick(t), BattleView.vJe.Stop()
        }
        OnAfterTick(t) {
            for (const e of this.Qot) e.GetVisible() && e.OnAfterTickBattleChildViewPanel(t)
        }
        OnBeforeShow() {
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[battleView]OnBeforeShow"), this
                .IsDestroyOrDestroying) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
                "[battleView]OnBeforeShow Cancel Because Destroy");
            else {
                this.REl(), this.crt();
                for (const t of this.Kot.values()) this.P01(t) ? t.ShowBattleChildViewPanel() : t
                    .HideBattleChildViewPanel();
                this.Cp1()
            }
        }
        OnAfterShow() {
            var t;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[battleView]OnAfterShow"), this
                .IsDestroyOrDestroying ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
                    "[battleView]OnAfterShow Cancel Because Destroy") : (this.UEl(), ModelManager_1.ModelManager
                    .BattleUiModel.ChildViewData.AddBattleUiCommonChildVisibleReason(0), (t = ModelManager_1
                        .ModelManager.BattleUiModel)
                    .TryBroadcastCacheRoleLevelUpData(), t.TryBroadcastCacheRevive(), EventSystem_1.EventSystem
                    .Emit(EventDefine_1.EEventName.BattleViewActiveSequenceFinish), EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.ActiveBattleView), EventCSharpBridge_1.EventCSharpBridge.Emit(
                        EventDefine_1.EEventName.TsActiveBattleView), EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.RedDotStart))
        }
        OnBeforeHide() {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[battleView]OnBeforeHide"), this.DEl(),
                ModelManager_1.ModelManager.BattleUiModel.ChildViewData.RemoveBattleUiCommonChildVisibleReason(0),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DisActiveBattleView)
        }
        OnAfterHide() {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[battleView]OnAfterHide");
            for (const t of this.Kot.values()) t.HideBattleChildViewPanel()
        }
        OnBeforeDestroy() {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[battleView]OnBeforeDestroy"), this.kre(), this
                .mrt(), this.UG0(), this.drt(), this.Crt(), this.ResetFormationCooldownExternal(), this.iNu
                ?.Destroy(), this.iNu = void 0, this.Xot = void 0, Info_1.Info.IsBuildDevelopmentOrDebug && (this
                    .zot = TimerSystem_1.TimerSystem.Forever(() => {
                        ModelManager_1.ModelManager.GameModeModel.WorldDone && (TimerSystem_1.TimerSystem
                                .Remove(this.zot), this.zot = void 0, Log_1.Log.CheckError()) && Log_1.Log
                            .Error("Battle", 17, "[battleView]主界面销毁超时，请将本次日志提交给测试")
                    }, CHECK_DESTROY_TIME))
        }
        OnAfterDestroy() {
            this.zot && (TimerSystem_1.TimerSystem.Remove(this.zot), this.zot = void 0), Log_1.Log.CheckDebug() &&
                Log_1.Log.Debug("Battle", 17, "[battleView]OnAfterDestroy")
        }
        Ore() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.fHe), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam, this.Zot), EventSystem_1.EventSystem
                .Add(EventDefine_1.EEventName.BattleUiAllRoleDataChanged, this.ert), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.AddEntity, this.Jpe), EventSystem_1.EventSystem.Add(EventDefine_1
                    .EEventName.RemoveEntity, this.zpe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .GmOnlyShowMiniMap, this.ttt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .GmOnlyShowJoyStick, this.HJe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .GmHideMissionAndBossName, this._F_), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .OnRouletteViewVisibleChanged, this.FJe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .OnRefreshFormationCooldownExternalInBattleView, this.cah), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.SeamlessTravelFinishBeforeShowUI, this.Yoh), EventSystem_1.EventSystem
                .Add(EventDefine_1.EEventName.BattleUiPlayAudio, this.rrt), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.BattleUiAlphaChanged, this.KHa), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.BattleUiPureModeChanged, this.TEl), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.OnEnableSceneItemDurabilityUI, this.AG0), InputDistributeController_1
                .InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.退出精简模式, this.fIl),
                InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1
                    .actionMappings.退出精简模式PC触摸板, this.fIl), Info_1.Info.IsInTouch() || EventSystem_1.EventSystem
                .Add(EventDefine_1.EEventName.InputControllerChange, this.XBo)
        }
        kre() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.fHe), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam, this.Zot), EventSystem_1.EventSystem
                .Remove(EventDefine_1.EEventName.BattleUiAllRoleDataChanged, this.ert), EventSystem_1.EventSystem
                .Remove(EventDefine_1.EEventName.AddEntity, this.Jpe), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.RemoveEntity, this.zpe), EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.GmOnlyShowMiniMap, this.ttt), EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.GmOnlyShowJoyStick, this.HJe), EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.GmHideMissionAndBossName, this._F_), EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.OnRouletteViewVisibleChanged, this.FJe), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.OnRefreshFormationCooldownExternalInBattleView, this.cah),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SeamlessTravelFinishBeforeShowUI, this
                    .Yoh), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiPlayAudio, this.rrt),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiAlphaChanged, this.KHa),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiPureModeChanged, this.TEl),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnableSceneItemDurabilityUI, this.AG0),
                InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1
                    .actionMappings.退出精简模式, this.fIl), InputDistributeController_1.InputDistributeController
                .UnBindAction(InputMappingsDefine_1.actionMappings.退出精简模式PC触摸板, this.fIl), EventSystem_1.EventSystem
                .Has(EventDefine_1.EEventName.InputControllerChange, this.XBo) && EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.InputControllerChange, this.XBo)
        }
        trt(t) {
            this.Jot !== t && (this.Jot = t, this.IsShow) && !this.EEl && this.UiViewSequence?.PlaySequencePurely(
                "Switch")
        }
        async qId() {
            this.Proxy.HeadStatePanel = new BattleHeadStatePanel_1.BattleHeadStatePanel, await this.Proxy
                .HeadStatePanel.Preload()
        }
        lrt() {
            this.Proxy.HeadStatePanel?.Init()
        }
        drt() {
            this.Proxy.HeadStatePanel && (this.Proxy.HeadStatePanel.ResetAllHeadStates(), this.Proxy
                .HeadStatePanel = void 0)
        }
        _rt() {
            this.Vot = new PartStatePanel_1.PartStatePanel, this.Vot.InitializePartStatePanel()
        }
        Crt() {
            this.Vot && (this.Vot.ResetPartStatePanel(), this.Vot = void 0)
        }
        UG0() {
            this.bG0 && (this.bG0.Reset(), this.bG0 = void 0)
        }
        ShowLinkButton(t) {
            this.iNu?.ShowLinkButton(t)
        }
        UpdateTimeDilationButton() {
            this.iNu?.UpdateTimeDilationButton()
        }
        OffsetMissionAnchor(t) {
            var e = this.GetItem(1); - 1 === this.XWC && (this.XWC = e.GetAnchorOffsetY()), e.SetAnchorOffsetY(-
                1 === t ? this.XWC : this.XWC + t)
        }
        async hrt(t, e, i = !1, s = 0) {
            var n = this.GetItem(t),
                e = new e;
            return await e.CreateThenShowByActorAsync(n.GetOwner(), s), this.Kot.set(t, e), i && this.Qot.push(e), e
        }
        ort(t) {
            return this.Kot.get(t)
        }
        LEl() {
            this.EEl = ModelManager_1.ModelManager.BattleUiModel.PureModeData?.IsOpen ?? !1, this.GetItem(15)
                ?.SetUIActive(this.EEl);
            for (const t of this.Kot.values()) t?.RefreshPureMode(this.EEl);
            this.EEl || this.GetItem(14)
                ?.SetUIActive(!0)
        }
        REl() {
            this.EEl && this.GetItem(14)
                ?.SetUIActive(!1)
        }
        UEl() {
            if (this.EEl) {
                this.GetItem(14)
                    ?.SetUIActive(!0);
                for (const t of this.Kot.values()) t?.RefreshPureMode(this.EEl)
            }
        }
        DEl() {
            this.EEl && this.GetItem(14)
                ?.SetUIActive(!1)
        }
        mrt() {
            for (const t of this.Kot.values()) void 0 !== t && t.Reset();
            this.Kot.clear(), this.Qot.length = 0
        }
        crt() {
            if (Info_1.Info.IsInTouch()) {
                var t = ModelManager_1.ModelManager.BattleUiSetModel.GetPanelDataMap();
                if (t)
                    for (var [e, i] of t) {
                        var s = this.ort(e);
                        if (s) {
                            var n, h, a, r, i = i.GetPanelItemDataMap();
                            if (i)
                                for (var [o, l] of i)
                                    if (l.IsInitialized()) {
                                        let t = s.GetItem(o);
                                        (t = -1 === o ? s.GetRootItem() : t) ? (n = l.Size, h = l.Alpha, a = l
                                            .OffsetX, r = l.OffsetY, l = l.HierarchyIndex, this.Xot.X = n, this.Xot
                                            .Y = n, this.Xot.Z = n, t.SetUIItemScale(this.Xot), t.SetAnchorOffsetX(
                                                a), t.SetAnchorOffsetY(r), t.SetUIItemAlpha(h), t.SetHierarchyIndex(
                                                l)) : Log_1.Log.CheckError() && Log_1.Log.Error("BattleUiSet", 17,
                                            "刷新移动端主界面设置时，找不到对应按钮", ["panelIndex", e], ["panelItemIndex", o])
                                    }
                        }
                    }
            }
        }
        P01(t) {
            return !(t.IsChildType(5) && !ModelManager_1.ModelManager.BattleUiModel.IsMissionPanelVisible)
        }
        X70(t) {
            t = Number(t[1]);
            return (Info_1.Info.IsInGamepad() ? this.Kot.get(13) : this.Kot.get(3))
                ?.GetBattleSkillItemByButtonType(t)
        }
        GetGuideUiItemAndUiItemForShowEx(t) {
            if (0 !== t.length) return (this.Ula.get(t[0]) || this.Ula.get("Default"))(t);
            Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 64, "BattleView相关的引导Extra参数设置错误，不能为空")
        }
        ResetFormationCooldownExternal() {
            this.Hot?.ResetFormationCooldownExternal(), this.sza?.ResetFormationCooldownExternal()
        }
        async rNu() {
            this.iNu = new FormationUnitNodeHandle_1.FormationUnitNodeHandle, await this.iNu.InitializeAsync(this
                .RootItem)
        }
        GetTopPanelPhoneMsgButtonItem() {
            return this.ort(5)
                .GetPanelItem("PhoneMsgButton")
        }
        GetTopPanelPhoneMsgButton() {
            return this.ort(5)
                .GetPhoneMsgButton()
        }
        async GetTopPanelEntitySequenceButtonRootAsync() {
            return this.ort(5)
                ?.GetEntitySequenceButtonRootAsync()
        }
    }(exports.BattleView = BattleView)
    .vJe = Stats_1.Stat.Create("[BattleView]BattleViewTick");
//# sourceMappingURL=BattleView.js.map
