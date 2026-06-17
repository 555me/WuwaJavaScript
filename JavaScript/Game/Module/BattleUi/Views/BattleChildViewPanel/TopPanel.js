"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TopPanel = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Stats_1 = require("../../../../../Core/Common/Stats"),
    BaseConfigController_1 = require("../../../../../Launcher/BaseConfig/BaseConfigController"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    BabelTowerBattleTopPanel_1 = require("../../../Activity/ActivityContent/BabelTower/BabelTowerBattleTopPanel"),
    ActivityDirectTrainHelper_1 = require("../../../Activity/ActivityContent/DirectTrain/ActivityDirectTrainHelper"),
    ActivityMowingRiskController_1 = require(
        "../../../Activity/ActivityContent/MowingRisk/Controller/ActivityMowingRiskController"),
    MowingRiskInBattleView_1 = require("../../../Activity/ActivityContent/MowingRisk/View/MowingRiskInBattleView"),
    ActivityController_1 = require("../../../Activity/ActivityController"),
    FlagChallengeExpView_1 = require("../../../Battle/FlagChallenge/View/FlagChallengeExpView"),
    MoraleExpView_1 = require("../../../Battle/Morale/View/MoraleExpView"),
    BossPilingTopItem_1 = require("../../../BossPiling/View/Item/BossPilingTopItem"),
    FunctionController_1 = require("../../../Functional/FunctionController"),
    HonamiStoryUtil_1 = require("../../../HonamiStory/HonamiStoryUtil"),
    InstanceDungeonController_1 = require("../../../InstanceDungeon/InstanceDungeonController"),
    InstanceDungeonGuideController_1 = require("../../../InstanceDungeon/InstanceDungeonGuideController"),
    MapRogueController_1 = require("../../../MapRogue/MapRogueController"),
    OnlineController_1 = require("../../../Online/OnlineController"),
    PhoneMsgController_1 = require("../../../PhoneMessage/PhoneMsgController"),
    ResDownLoadTopPanel_1 = require("../../../ResDownLoad/ResDownLoadTopPanel"),
    RoguelikeController_1 = require("../../../Roguelike/RoguelikeController"),
    TowerDefenceController_1 = require("../../../TowerDefence/TowerDefenceController"),
    TowerDefenceInBattleView_1 = require("../../../TowerDefence/View/TowerDefenceInBattleView"),
    TowerController_1 = require("../../../TowerDetailUi/TowerController"),
    AlertAreaInfoView_1 = require("../AlertAreaView/AlertAreaInfoView"),
    BattleDungeonGuideButton_1 = require("../BattleChildView/BattleDungeonGuideButton"),
    BattleEntranceButton_1 = require("../BattleChildView/BattleEntranceButton"),
    BattleEntranceRoleButton_1 = require("../BattleChildView/BattleEntranceRoleButton"),
    BattleFishingView_1 = require("../BattleChildView/BattleFishingView"),
    BattleFormationButton_1 = require("../BattleChildView/BattleFormationButton"),
    BattleOnlineButton_1 = require("../BattleChildView/BattleOnlineButton"),
    BattlePhoneMessageButton_1 = require("../BattleChildView/BattlePhoneMessageButton"),
    BattleQuestButton_1 = require("../BattleChildView/BattleQuestButton"),
    BattleTowerButton_1 = require("../BattleChildView/BattleTowerButton"),
    BattleHonamiStoryLeaveButton_1 = require("../HonamiStory/BattleHonamiStoryLeaveButton"),
    BattleHonamiStoryMapLevelView_1 = require("../HonamiStory/BattleHonamiStoryMapLevelView"),
    BattleHonamiStoryPlayerStateView_1 = require("../HonamiStory/BattleHonamiStoryPlayerStateView"),
    MiniMapView_1 = require("../MiniMapView"),
    MoraleBuffBattleView_1 = require("../Morale/MoraleBuffBattleView"),
    ShipTowerBuffBattleView_1 = require("../ShipTower/ShipTowerBuffBattleView"),
    SilentAreaInfoView_1 = require("../SilentAreaView/SilentAreaInfoView"),
    TopPanelWavePlateTip_1 = require("../Tips/TopPanelWavePlateTip"),
    BattleChildViewPanel_1 = require("./BattleChildViewPanel"),
    CommonTopButtonPanel_1 = require("./CommonTopButtonPanel"),
    GamepadTopPanel_1 = require("./GamepadTopPanel"),
    battleUiChildren = [4, 3, 2, 1];
class TopPanel extends BattleChildViewPanel_1.BattleChildViewPanel {
        constructor() {
            super(...arguments), this.Vet = void 0, this.Het = void 0, this.jet = void 0, this.Wet = void 0, this
                .Ket = void 0, this.ZB1 = void 0, this.dau = void 0, this.Qet = void 0, this.JOm = void 0, this
                .Xet = void 0, this.$et = void 0, this.Yet = void 0, this.Jet = void 0, this.zet = void 0, this
                .pCa = void 0, this.bG_ = void 0, this.SJ1 = void 0, this.H9a = void 0, this.w_c = void 0, this
                .wF1 = void 0, this.Zet = void 0, this.fDn = void 0, this.Sml = void 0, this.XWl = void 0, this
                .BMl = void 0, this.YWl = void 0, this.sQd = void 0, this.Rim = void 0, this.zom = void 0, this
                .bqm = void 0, this.pO_ = void 0, this.NL1 = void 0, this.laC = void 0, this._aC = void 0, this
                .uaC = void 0, this.caC = void 0, this.$WC = void 0, this.Oze = !1, this.Wot = !1, this.sev =
                void 0, this.eet = t => {
                    var e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(t.Id);
                    e && e.GetSilentAreaShowInfo() && this.zet.StartShow(t.Id, e)
                }, this.oet = (t, e) => {
                    this.zet?.Id === t && this.zet.EndShow()
                }, this.ett = () => {
                    this.Zet?.SetOtherHide(!1), this.zet.EndShow()
                }, this.vCa = t => {
                    t ? this.pCa?.StartShow() : this.pCa?.EndShow()
                }, this.j9a = t => {
                    this.H9a?.CustomSetActive(t), t && (t = ModelManager_1.ModelManager.MowingRiskModel
                        .BuildInBattleRootData(), this.H9a?.RefreshByCustomData(t))
                }, this.ttt = t => {
                    for (const e of this.Het) e.SetGmHide(!t);
                    this.jet.SetGmHide(!t), this.Ket.SetGmHide(!t)
                }, this.XBo = () => {
                    this.Oze = Info_1.Info.IsInGamepad(), this.Vet && this.Vet.RefreshOnPlatformChanged();
                    for (const t of this.Het) t.SetGamepadHide(this.Oze);
                    this.Qet.RefreshButtonState(), this.Oze ? (this.GetItem(40)
                            .SetUIActive(!1), this.zWl()) : Info_1.Info.IsInTouch() || this.GetItem(40)
                        .SetUIActive(!0)
                }, this.itt = () => {
                    this.ott(), this.rkd()
                }, this.ntt = () => {
                    var t = ModelManager_1.ModelManager.InstanceDungeonGuideModel.GetHaveGuide(),
                        e = (t ? (this.Xet.SetOtherHide(!0), this.$et.SetOtherHide(!1)) : (this.Xet.SetOtherHide(!
                            1), this.$et.SetOtherHide(!0)), this.Gv1()),
                        i = (e && (this.Xet.SetOtherHide(!0), this.$et.SetOtherHide(!0)), ModelManager_1
                            .ModelManager.BattleLinkModel.CheckInDreamLink()),
                        i = (i && this.Xet.SetOtherHide(!0), ModelManager_1.ModelManager.ShipTowerModel
                            .CheckInBattleShipTower()),
                        i = (i && this.Xet.SetOtherHide(!0), ModelManager_1.ModelManager.FlagChallengeBattleModel
                            ?.IsInFlagChallengeDungeon);
                    i && this.Xet.SetOtherHide(!0), this.WWC() && (this.Xet.SetOtherHide(!0), this.$et.SetOtherHide(
                            !0)), ModelManager_1.ModelManager.BattleUiModel.EnvironmentKeyData
                        .SetEnvironmentKeyVisible(3, t && !e)
                }, this.xie = () => {
                    this.Qet.RefreshButtonState()
                }, this.RQe = (t, e) => {
                    for (const i of this.Het) i.SetFunctionOpen(t, e)
                }, this.QF_ = () => {
                    var t = ModelManager_1.ModelManager.AlertAreaModel?.GetAlertUiVisibleAreaId();
                    void 0 === t ? this.BMl?.EndShow() : this.BMl?.StartShow(t)
                }, this.VL1 = () => {
                    !!ModelManager_1.ModelManager.MoraleBattleModel?.IsMoraleActive() ? this.NL1?.StartShow() : this
                        .NL1?.EndShow()
                }, this.h$1 = t => {
                    this.VL1(), this.MJ1(), this.dau?.SetOtherHide(!t), ModelManager_1.ModelManager.BattleUiModel
                        ?.EnvironmentKeyData?.SetEnvironmentKeyVisible(9, t)
                }, this.T5u = (t, e, i, s) => {
                    var a;
                    "1" === e.Parameters[0] && (a = Number(e.Parameters[1]), ModelManager_1.ModelManager.MoraleModel
                            ?.GamePlayFinishTeamBuffId === a) && this.MJ1(), Log_1.Log.CheckDebug() && Log_1.Log
                        .Debug("Morale", 69, "TopPanel - OnCharOnBuffAddShowMoraleBuffTips", ["cue", e.Parameters],
                            ["isAdd", i])
                }, this.stt = () => {
                    UiManager_1.UiManager.OpenView("FunctionView")
                }, this.att = () => {
                    FunctionController_1.FunctionController.OpenFunctionRelateView(10009)
                }, this.htt = () => !ModelManager_1.ModelManager.ActivityModel.GetIfShowActivity(), this.ltt =
            () => {
                    InstanceDungeonController_1.InstanceDungeonController.OnClickInstanceDungeonExitButton()
                }, this.KYe = () => {
                    var t = ModelManager_1.ModelManager.GameModeModel.IsMulti,
                        e = ModelManager_1.ModelManager.OnlineModel.IsOnlineDisabled();
                    !t && e ? OnlineController_1.OnlineController.ShowTipsWhenOnlineDisabled() : UiManager_1
                        .UiManager.OpenView("OnlineWorldHallView")
                }, this._tt = () => {
                    FunctionController_1.FunctionController.OpenFunctionRelateView(10002)
                }, this.ZOm = () => {
                    PhoneMsgController_1.PhoneMsgController.OpenAndJumpShowTipShortMessage(1, 1)
                }, this.Omt = () => {
                    FunctionController_1.FunctionController.OpenFunctionRelateView(10010)
                }, this.utt = () => {
                    FunctionController_1.FunctionController.OpenFunctionRelateView(10040)
                }, this.ctt = () => {
                    ActivityController_1.ActivityController.OpenActivityById(0, 1)
                }, this.mtt = () => {
                    FunctionController_1.FunctionController.OpenFunctionRelateView(10001)
                }, this.dtt = () => {
                    FunctionController_1.FunctionController.OpenFunctionRelateView(10023)
                }, this.Ctt = () => {
                    HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryAreaDungeon() ? UiManager_1.UiManager
                        .OpenView("HonamiStoryQuestView") : UiManager_1.UiManager.OpenView("QuestView")
                }, this.gtt = () => {
                    InstanceDungeonGuideController_1.InstanceDungeonGuideController.StartReplayGuide()
                }, this.ftt = () => {
                    TowerController_1.TowerController.OpenTowerGuide()
                }, this.ptt = () => {
                    ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsInWeeklyRogue() ? UiManager_1.UiManager
                        .OpenView("WeeklyRogueInfo") : MapRogueController_1.MapRogueController
                        .CheckInMapRogueInstance() ? UiManager_1.UiManager.OpenView("RogueBattleSummary") :
                        RoguelikeController_1.RoguelikeController.OpenRogueInfoView()
                }, this.vtt = () => ModelManager_1.ModelManager.RoguelikeModel.CheckInRoguelike() || ModelManager_1
                .ModelManager.WeeklyRogueModel.CheckIsInWeeklyRogue(), this.pDn = () => {
                    FunctionController_1.FunctionController.OpenFunctionRelateView(10019)
                }, this.vDn = () => ModelManager_1.ModelManager.RoguelikeModel.CheckInRoguelike() && !ModelManager_1
                .ModelManager.WeeklyRogueModel.CheckIsInWeeklyRogue(), this.Mtt = () => {
                    FunctionController_1.FunctionController.OpenFunctionRelateView(10007)
                }, this.Ett = () => {
                    var t = this.GetExtendToggle(18)
                        .ToggleState;
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("BattleUiSet", 27, "当前背景播放音乐按钮 ToggleState", [
                        "currentToggleState", t
                    ]), 0 === t ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("BattleUiSet", 27, "停止背景音乐"), UE
                        .KuroBgPlayerStatic.Stop()) : 1 === t && (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "BattleUiSet", 27, "背景播放音乐"), UE.KuroBgPlayerStatic.Play())
                }, this.ek1 = () => {
                    ActivityDirectTrainHelper_1.ActivityDirectTrainHelper.TryOpenPro(!1)
                }, this.tk1 = () => !ActivityDirectTrainHelper_1.ActivityDirectTrainHelper.IsProOpen || !
                ActivityDirectTrainHelper_1.ActivityDirectTrainHelper.IsInValidInstance, this.ik1 = t => {
                    this.ZB1?.SetOtherHide(!t)
                }, this.mau = () => {
                    ModelManager_1.ModelManager.MoraleModel?.IsInitData && UiManager_1.UiManager.OpenView(
                        "MoraleAreaSumView")
                }, this.fau = () => !ModelManager_1.ModelManager.MoraleBattleModel?.IsMoraleActive(), this.Gd_ =
                t => {
                    this.pO_?.SetDriveFishingShipVisible(t), ModelManager_1.ModelManager.BattleUiModel.ChildViewData
                        ?.SetChildVisible(8, 7, !t), ModelManager_1.ModelManager.BattleUiModel.ChildViewData
                        ?.SetChildVisible(8, 8, !t)
                }, this.AF1 = () => {
                    this.PF1()
                }, this.aQd = () => {
                    FunctionController_1.FunctionController.OpenFunctionRelateView(10102)
                }, this.hQd = () => !HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon(), this.daC =
            () => {
                    var t = ModelManager_1.ModelManager.FlagChallengeBattleModel.ActivityId,
                        e = ModelManager_1.ModelManager.FlagChallengeBattleModel.LevelId,
                        i = ModelManager_1.ModelManager.FlagChallengeBattleModel.AreaId,
                        s = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(t),
                        i = ModelManager_1.ModelManager.FlagChallengeModel.GetLevelRecommendStrongholdId(t, e, [i]),
                        s = s.GetStrongholdData(i);
                    ControllerHolder_1.ControllerHolder.FlagChallengeController.OpenFlagChallengeAreaDetailView(t,
                        e, s.StrongholdConfig.AreaId, i)
                }, this.maC = () => {
                    ControllerHolder_1.ControllerHolder.FlagChallengeController.OpenFlagChallengeBuffView(
                        ModelManager_1.ModelManager.FlagChallengeBattleModel.ActivityId)
                }, this.faC = () => {
                    ControllerHolder_1.ControllerHolder.FlagChallengeBattleController.OpenPauseView()
                }, this.gaC = () => !ModelManager_1.ModelManager.FlagChallengeBattleModel.IsInFlagChallengeDungeon,
                this.CaC = () => {
                    !!ModelManager_1.ModelManager.FlagChallengeBattleModel?.IsInFlagChallengeDungeon ? this.laC
                        ?.StartShow() : this.laC?.EndShow()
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
                [12, UE.UIItem],
                [13, UE.UIItem],
                [17, UE.UIItem],
                [16, UE.UIItem],
                [15, UE.UIItem],
                [18, UE.UIExtendToggle],
                [19, UE.UIItem],
                [20, UE.UIItem],
                [21, UE.UIItem],
                [22, UE.UIItem],
                [23, UE.UIItem],
                [24, UE.UIItem],
                [25, UE.UIItem],
                [27, UE.UIItem],
                [28, UE.UIItem],
                [29, UE.UIItem],
                [30, UE.UIItem],
                [31, UE.UIItem],
                [32, UE.UIItem],
                [33, UE.UIItem],
                [34, UE.UIItem],
                [35, UE.UIItem],
                [36, UE.UIItem],
                [38, UE.UIItem],
                [39, UE.UIItem]
            ], Info_1.Info.IsInTouch() || (this.ComponentRegisterInfos.push([40, UE.UIItem]), this
                .ComponentRegisterInfos.push([41, UE.UIItem]), this.ComponentRegisterInfos.push([42, UE.UIItem])
                ), this.BtnBindInfo = [
                [18, this.Ett]
            ]
        }
        async InitializeAsync() {
            this.Het = [], await Promise.all([this.Stt(), this.ytt(), this.Itt(), this.Ttt(), this.Ltt(), this
            .Dtt(), this.gau(), this.v2c(), this.Rtt(), this.Utt(), this.Att(), this.Ptt(), this.xtt(), this
                .wtt(), this.Btt(), this.MDn(), this.u8c(), this.btt(), this.rk1(), this.qtt(), this.Gtt(),
                this.MCa(), this.LG_(), this.EJ1(), this.R_c(), this.xF1(), this.W9a(), this.yml(), this
                .qMl(), this.vO_(), this.jL1(), this.paC(), this.art(), this.Jom(), this.eGm(), this.KWC()
            ]), this.Ntt()
        }
        OnSeamlessTravelFinish() {
            this.Vet.RefreshMiniMap(), this.Ntt()
        }
        OnShowBattleChildViewPanel() {
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(0, battleUiChildren, !0),
                this.Vet.ShowBattleVisibleChildView();
            for (const t of this.Het) t.ShowBattleVisibleChildView();
            this.zet.ShowBattleVisibleChildView(), this.Zet.ShowBattleVisibleChildView(), this.pCa
                .ShowBattleVisibleChildView(), this.bG_.ShowBattleVisibleChildView(), this.SJ1
                .ShowBattleVisibleChildView(), this.H9a.ShowBattleVisibleChildView(), this.w_c
                .ShowBattleVisibleChildView(), this.wF1.ShowBattleVisibleChildView(), this.BMl
                .ShowBattleVisibleChildView(), this.Sml.ShowBattleVisibleChildView(), this.pO_
                .ShowBattleVisibleChildView(), this.NL1.ShowBattleVisibleChildView(), this.laC
                ?.ShowBattleVisibleChildView(), this.zom?.ShowBattleVisibleChildView(), this.bqm
                ?.ShowBattleVisibleChildView(), this.$WC?.ShowBattleVisibleChildView(), this.Oze && !this.Qet
                .GetActive() && this.Qet.RefreshButtonState()
        }
        OnHideBattleChildViewPanel() {
            ModelManager_1.ModelManager.BattleUiModel?.ChildViewData.SetChildrenVisible(0, battleUiChildren, !1),
                this.Vet.HideBattleVisibleChildView();
            for (const t of this.Het) t.HideBattleVisibleChildView();
            this.zet.HideBattleVisibleChildView(), this.pCa.HideBattleVisibleChildView(), this.bG_
                .HideBattleVisibleChildView(), this.SJ1.HideBattleVisibleChildView(), this.H9a
                .HideBattleVisibleChildView(), this.w_c.HideBattleVisibleChildView(), this.wF1
                .HideBattleVisibleChildView(), this.Sml.HideBattleVisibleChildView(), this.BMl
                .HideBattleVisibleChildView(), this.pO_.HideBattleVisibleChildView(), this.NL1
                .HideBattleVisibleChildView(), this.laC?.HideBattleVisibleChildView(), this.zom
                ?.HideBattleVisibleChildView(), this.bqm?.HideBattleVisibleChildView(), this.$WC
                ?.HideBattleVisibleChildView()
        }
        Ntt() {
            this.Oze = Info_1.Info.IsInGamepad();
            for (const t of this.Het) t.SetGamepadHide(this.Oze);
            this.Ott(), this.ott(), this.Gvu(), this.ktt(), this.SCa(), this.wG_(), this.MJ1(), this.A_c(), this
                .zXu(), this.PF1(), this.Q9a(), this.v7a(), this.ntt(), this.ln_(), this.QF_(), this.VL1(), this
                .CaC(), this.rkd(), Log_1.Log.CheckInfo() && Log_1.Log.Info("BattleUiSet", 27, "IOS 审核音乐Toggle", [
                    " BaseConfigController.GetIosAuditFirstDownloadTip()", BaseConfigController_1
                    .BaseConfigController.GetIosAuditFirstDownloadTip()
                ]), 1 === Info_1.Info.PlatformType && BaseConfigController_1.BaseConfigController
                .GetIosAuditFirstDownloadTip() && (this.GetExtendToggle(18)
                    ?.RootUIComp.SetUIActive(!0), this.GetExtendToggle(18)
                    ?.SetToggleState(0), Log_1.Log.CheckInfo()) && Log_1.Log.Info("BattleUiSet", 27,
                    "初始化IOS 背景播放按钮"), this.Oze ? (this.GetItem(40)
                    .SetUIActive(!1), this.zWl()) : Info_1.Info.IsInTouch() || this.GetItem(40)
                .SetUIActive(!0)
        }
        Reset() {
            this.Vet.Reset(), this.Vet = void 0, this.Het = void 0, super.Reset()
        }
        OnTickBattleChildViewPanel(t) {
            TopPanel.vJe.Start(), this.Vet.RefreshShow(), this.BMl?.Tick(t), this.NL1?.Tick(t), this.laC?.Tick(t),
                TopPanel.vJe.Stop()
        }
        AddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.XBo), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnActivityUpdate, this.itt), EventSystem_1.EventSystem
                .Add(EventDefine_1.EEventName.DungeonGuideChange, this.ntt), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.BattleUiCurRoleDataChanged, this.xie), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.OnFunctionOpenSet, this.RQe), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.OnFunctionOpenUpdate, this.RQe), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.GmOnlyShowMiniMap, this.ttt), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.GeneralLogicTreeStartShowTrackText, this.eet), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.GeneralLogicTreeEndShowTrackText, this.oet), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnShowTowerGuideButton, this.ett), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.TowerDefenseShowInBattleView, this.vCa), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.MowingRiskInBattleViewSetActive, this.j9a), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnUpdateAreaAlertUiVisible, this.QF_), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.DriveFishingShipStateChanged, this.Gd_), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnRefreshSubPackDownLoadState, this.AF1), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnRefreshSubPackageDownLoadByPriority, this.AF1),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMoraleActiveChanged, this.h$1),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharOnBuffAddShowMoraleBuffTips, this.T5u),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityDirectTrainProSetActive, this.ik1)
        }
        RemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.XBo),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityUpdate, this.itt), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.DungeonGuideChange, this.ntt), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.BattleUiCurRoleDataChanged, this.xie), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenSet, this.RQe), EventSystem_1.EventSystem
                .Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.RQe), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.GmOnlyShowMiniMap, this.ttt), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.GeneralLogicTreeStartShowTrackText, this.eet), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.GeneralLogicTreeEndShowTrackText, this.oet),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnShowTowerGuideButton, this.ett),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TowerDefenseShowInBattleView, this.vCa),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MowingRiskInBattleViewSetActive, this
                .j9a), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateAreaAlertUiVisible, this
                    .QF_), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DriveFishingShipStateChanged,
                    this.Gd_), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .OnRefreshSubPackDownLoadState, this.AF1), EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.OnRefreshSubPackageDownLoadByPriority, this.AF1), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.OnMoraleActiveChanged, this.h$1), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.CharOnBuffAddShowMoraleBuffTips, this.T5u), EventSystem_1.EventSystem
                .Remove(EventDefine_1.EEventName.OnActivityDirectTrainProSetActive, this.ik1)
        }
        ln_() {
            var t = ModelManager_1.ModelManager.BattleUiModel.TreeHandle,
                e = ModelManager_1.ModelManager.BattleUiModel.TreeIncIdHandle;
            t && e ? this.zet.StartShow(e, t) : this.zet.EndShow()
        }
        zWl() {
            this.aev()
                .then(() => {
                    this.IsDestroyOrDestroying || (this.YWl?.ShowBattleVisibleChildView(), this.XWl
                        ?.ShowBattleVisibleChildView())
                })
        }
        async art() {
            Info_1.Info.IsInGamepad() ? await this.aev() : this.GetItem(41)
                ?.SetUIActive(!1)
        }
        async lza() {
            ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.RefreshButtonData(), await this.JWl(),
                await this.ZWl(), this.Wot = !0
        }
        async aev() {
            this.Wot || (this.sev || (this.sev = this.lza()
                .finally(() => {
                    this.sev = void 0
                })), await this.sev)
        }
        async GetEntitySequenceButtonRootAsync() {
            return Info_1.Info.IsInGamepad() ? this.GetItem(41) ? (await this.aev(), this.YWl?.GetPanelItem(
                "EntitySequenceButtonRoot")) : void 0 : this.GetItem(39)
        }
        Gv1() {
            return ModelManager_1.ModelManager.RoguelikeModel.CheckInRoguelike() || ModelManager_1.ModelManager
                .WeeklyRogueModel.CheckIsInWeeklyRogue() || ControllerHolder_1.ControllerHolder.MapRogueController
                .CheckInMapRogueInstance()
        }
        WWC() {
            return 55 === (ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstSubType ?? -1)
        }
        Ott() {
            ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() ? this.jet.SetOtherHide(!1) : this
                .jet.SetOtherHide(!0)
        }
        ott() {
            this.Gv1() || ModelManager_1.ModelManager.BattleLinkModel.CheckInDreamLink() ? this.Ket.SetOtherHide(!
                0) : this.Ket.SetOtherHide(!ModelManager_1.ModelManager.ActivityModel.GetIfShowActivity())
        }
        Gvu() {
            this.ZB1?.SetOtherHide(!ActivityDirectTrainHelper_1.ActivityDirectTrainHelper.IsProOpen || !
                ActivityDirectTrainHelper_1.ActivityDirectTrainHelper.IsInValidInstance)
        }
        ktt() {
            this.Zet.SetOtherHide(!ModelManager_1.ModelManager.TowerModel.CheckInTower())
        }
        SCa() {
            TowerDefenceController_1.TowerDefenseController.CheckInInstanceDungeon() ? this.pCa?.StartShow() : this
                .pCa?.EndShow()
        }
        wG_() {
            var t = ModelManager_1.ModelManager.ShipTowerModel.CheckInBattleShipTower(),
                e = ModelManager_1.ModelManager.ShipTowerModel.CheckIsScoreBattle();
            t && !e ? this.bG_?.StartShow() : this.bG_?.EndShow()
        }
        MJ1() {
            ModelManager_1.ModelManager.MoraleModel.GetBattleIsShowBuff() ? this.SJ1?.StartShow() : this.SJ1
                ?.EndShow()
        }
        A_c() {
            ModelManager_1.ModelManager.BabelTowerModel.CheckInBattleBabelTower() ? this.w_c?.StartShow() : this.w_c
                ?.EndShow()
        }
        zXu() {
            var t = ModelManager_1.ModelManager.ShipTowerModel.CheckInBattleShipTower(),
                e = ModelManager_1.ModelManager.ShipTowerModel.CheckIsScoreBattle();
            this.Vet.SetShipTowerVisible(!t || !e)
        }
        PF1() {
            ModelManager_1.ModelManager.SubPackageDownLoadModel.NeedShowBattleViewButton() ? this.wF1?.StartShow() :
                this.wF1?.EndShow()
        }
        Q9a() {
            var t = ActivityMowingRiskController_1.ActivityMowingRiskController.Instance.CheckInInstanceDungeon();
            this.j9a(t)
        }
        v7a() {
            var t = ModelManager_1.ModelManager.BattleLinkModel.CheckInDreamLink();
            t && (this.Het.forEach(t => {
                t.SetOtherHide(!0)
            }), this.jet.SetOtherHide(!1)), this.Vet.SetBattleLinkVisible(!t)
        }
        rkd() {
            var t = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon(),
                e = ModelManager_1.ModelManager.FlagChallengeBattleModel?.IsInFlagChallengeDungeon ?? !1;
            t ? this._Qd() : e ? this.vaC() : this.WWC() ? this.QWC() : this.Ftt()
        }
        _Qd() {
            this.Het.forEach(t => {
                    t.SetOtherHide(!0)
                }), this.sQd?.SetOtherHide(!1), this.fDn.SetOtherHide(!1), this.Xet.SetOtherHide(!1),
                HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryMainDungeon() ? this.jet.SetOtherHide(!1) : (
                    this.Rim?.SetOtherHide(!1), this.wF1?.EndShow(), this.wF1?.SetOtherHide(!0))
        }
        vaC() {
            this.Het.forEach(t => {
                    t.SetOtherHide(!0)
                }), this.Xet.SetOtherHide(!0), this._aC.SetOtherHide(!1), this.uaC.SetOtherHide(!1), this.caC
                .SetOtherHide(!1)
        }
        Ftt() {
            var t = this.Gv1(),
                e = t || ModelManager_1.ModelManager.BabelTowerModel.CheckInBattleBabelTower();
            e && (this.Het.forEach(t => {
                    t.SetOtherHide(!0)
                }), this.jet.SetOtherHide(!1)), this.Vet.SetRoguelikeVisible(!e), this.Yet.SetOtherHide(!t), this
                .fDn.SetOtherHide(!t)
        }
        async Stt() {
            var t = this.GetItem(1);
            this.Wet = await this.Vtt(t, "BattleViewMenu", void 0, !1, !0, 2), this.Wet.BindOnClicked(this.stt)
        }
        async ytt() {
            var t = this.GetItem(3);
            (await this.Vtt(t, "BattleViewGachaButton", 10009))
            .BindOnClicked(this.att)
        }
        async Itt() {
            var t = this.GetItem(2);
            this.jet = await this.Vtt(t, void 0, void 0, !0, !1, 1), this.jet.BindOnClicked(this.ltt)
        }
        async Ptt() {
            var t = this.GetItem(10);
            this.Ket = await this.Vtt(t, "ActivityEntrance", 10053), this.Ket.SetGetOtherHideCallCall(this.htt),
                this.Ket.BindOnClicked(this.ctt)
        }
        async Ttt() {
            var t = this.GetItem(4),
                e = {
                    RedDotName: void 0,
                    FunctionType: 10021,
                    ChildType: 3,
                    HideInGamepad: !1,
                    HideByRoleConfig: !0
                };
            this.Qet = await this.NewStaticChildViewAsync(t.GetOwner(), BattleOnlineButton_1.BattleOnlineButton, e),
                this.Het.push(this.Qet), this.Qet.BindOnClicked(this.KYe)
        }
        async Dtt() {
            var t = this.GetItem(6);
            (await this.Vtt(t, "FunctionInventory", void 0, !0))
            .BindOnClicked(this._tt)
        }
        async eGm() {
            var t;
            BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTipWithSkip() ? this.GetItem(38)
                .SetUIActive(!1) : (t = this.GetItem(38), this.JOm = await this.NewStaticChildViewAsync(t
                .GetOwner(), BattlePhoneMessageButton_1.BattlePhoneMessageButton, {
                        RedDotName: "FunctionPhoneMsg",
                        FunctionType: 10130,
                        ChildType: 3,
                        HideInGamepad: !0,
                        HideByRoleConfig: !0
                    }), this.Het.push(this.JOm), this.JOm.BindOnClicked(this.ZOm))
        }
        async v2c() {
            var t;
            BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTipWithSkip() ? (Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("BattleUiSet", 5, "初始化IOS 商店按钮"), t = this.GetItem(5), (
                        await this.Vtt(t, "FunctionPayShop", 10010, !0))
                    .BindOnClicked(this.Omt)) : this.GetItem(5)
                .SetUIActive(!1)
        }
        async Rtt() {
            var t = this.GetItem(7);
            (await this.Vtt(t, "BattlePass", 10040))
            .BindOnClicked(this.utt)
        }
        async Utt() {
            var t = this.GetItem(8);
            (await this.s9p(t, "FunctionRole", 10001, !0))
            .BindOnClicked(this.mtt)
        }
        async Att() {
            var t = this.GetItem(9);
            (await this.Vtt(t, "AdventureBattleButton", 10023, !1))
            .BindOnClicked(this.dtt)
        }
        async Ltt() {
            var t = this.GetItem(0);
            this.Vet = await this.NewStaticChildViewAsync(t.GetOwner(), MiniMapView_1.MiniMapView)
        }
        async qtt() {
            var t = this.GetItem(15);
            this.zet = await this.NewDynamicChildViewAsync(t.GetOwner(), SilentAreaInfoView_1.SilentAreaView)
        }
        async MCa() {
            var t = this.GetItem(20);
            this.pCa = await this.NewDynamicChildViewAsync(t.GetOwner(), TowerDefenceInBattleView_1
                .TowerDefenseInBattleView)
        }
        async LG_() {
            var t = this.GetItem(27);
            this.bG_ = await this.NewDynamicChildViewAsync(t.GetOwner(), ShipTowerBuffBattleView_1
                .ShipTowerBuffBattleView)
        }
        async EJ1() {
            var t = this.GetItem(33);
            this.SJ1 = await this.NewDynamicChildViewAsync(t.GetOwner(), MoraleBuffBattleView_1
                .MoraleBuffBattleView)
        }
        async R_c() {
            var t = this.GetItem(28);
            this.w_c = await this.NewDynamicChildViewByResourceId(t, "UiItem_BabelTowerBattleTopPanel",
                BabelTowerBattleTopPanel_1.BabelTowerBattleTopPanel)
        }
        async xF1() {
            var t = this.GetItem(30);
            this.wF1 = await this.NewDynamicChildViewByResourceId(t, "BtnDownload", ResDownLoadTopPanel_1
                .ResDownLoadTopPanel)
        }
        async W9a() {
            var t = this.GetItem(21);
            this.H9a = await this.NewDynamicChildViewAsync(t.GetOwner(), MowingRiskInBattleView_1
                .MowingRiskInBattleView)
        }
        async Gtt() {
            var t = this.GetItem(16),
                e = {
                    RedDotName: void 0,
                    FunctionType: void 0,
                    ChildType: 3,
                    HideInGamepad: !1,
                    HideByRoleConfig: !0
                };
            this.Zet = await this.NewStaticChildViewAsync(t.GetOwner(), BattleTowerButton_1.BattleTowerButton, e),
                this.Zet.BindOnClicked(this.ftt)
        }
        async s9p(t, e = void 0, i = void 0, s = !1, a = !0, n = 3) {
            e = {
                RedDotName: e,
                FunctionType: i,
                ChildType: n,
                HideInGamepad: s,
                HideByRoleConfig: a
            }, i = await this.NewStaticChildViewAsync(t.GetOwner(), BattleEntranceRoleButton_1
                .BattleEntranceRoleButton, e);
            return this.Het.push(i), i
        }
        async Vtt(t, e = void 0, i = void 0, s = !1, a = !0, n = 3) {
            e = {
                RedDotName: e,
                FunctionType: i,
                ChildType: n,
                HideInGamepad: s,
                HideByRoleConfig: a
            }, i = await this.NewStaticChildViewAsync(t.GetOwner(), BattleEntranceButton_1.BattleEntranceButton,
                e);
            return this.Het.push(i), i
        }
        async hkd(t, e = void 0, i = void 0, s = void 0, a = !1, n = !0, o = 3) {
            i = {
                RedDotName: i,
                FunctionType: s,
                ChildType: o,
                HideInGamepad: a,
                HideByRoleConfig: n,
                IconPath: e
            }, s = await this.NewDynamicChildViewByResourceId(t, "BtnEnter", CommonTopButtonPanel_1
                .CommonTopButtonPanel, !1, i);
            return this.Het.push(s), s
        }
        async xtt() {
            var t = this.GetItem(11);
            let e = "BattleViewQuestButton";
            var i = {
                RedDotName: e = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryAreaDungeon() ? void 0 : e,
                FunctionType: 10004,
                ChildType: 3,
                HideInGamepad: !1,
                HideByRoleConfig: !0
            };
            this.Xet = await this.NewStaticChildViewAsync(t.GetOwner(), BattleQuestButton_1.BattleQuestButton, i),
                this.Het.push(this.Xet), this.Xet.BindOnClicked(this.Ctt)
        }
        async wtt() {
            var t = this.GetItem(12),
                e = {
                    RedDotName: void 0,
                    FunctionType: void 0,
                    HideInGamepad: !1,
                    HideByRoleConfig: !0,
                    ChildType: 3
                };
            this.$et = await this.NewStaticChildViewAsync(t.GetOwner(), BattleDungeonGuideButton_1
                    .BattleDungeonGuideButton, e), this.Het.push(this.$et), this.$et.BindOnClicked(this.gtt), this
                .$et.SetOtherHide(!0)
        }
        async Btt() {
            var t = this.GetItem(13);
            this.Yet = await this.Vtt(t, void 0, void 0), this.Yet.BindOnClicked(this.ptt), this.Yet
                .SetGetOtherHideCallCall(this.vtt)
        }
        async MDn() {
            var t = this.GetItem(19);
            this.fDn = await this.Vtt(t, void 0, void 0), this.fDn.BindOnClicked(this.pDn), this.fDn
                .SetGetOtherHideCallCall(this.vDn)
        }
        async u8c() {
            var t;
            BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTip() ? (t = this.GetItem(29), (
                        await this.Vtt(t, void 0, void 0))
                    .BindOnClicked(this.pDn)) : this.GetItem(29)
                ?.SetUIActive(!1)
        }
        async btt() {
            var t = this.GetItem(17),
                e = {
                    RedDotName: void 0,
                    FunctionType: 10007,
                    ChildType: 3,
                    HideInGamepad: !0,
                    HideByRoleConfig: !0
                };
            this.Jet = await this.NewStaticChildViewAsync(t.GetOwner(), BattleFormationButton_1
                .BattleFormationButton, e), this.Het.push(this.Jet), this.Jet.BindOnClicked(this.Mtt)
        }
        async rk1() {
            var t = this.GetItem(31),
                t = await this.Vtt(t, "ActivityDirectTrainProEntry", 10095);
            t.BindOnClicked(this.ek1), t.SetGetOtherHideCallCall(this.tk1), this.ZB1 = t
        }
        async gau() {
            var t = this.GetItem(34),
                t = await this.Vtt(t, "Morale", void 0);
            t.BindOnClicked(this.mau), t.SetGetOtherHideCallCall(this.fau), t.SetOtherHide(this.fau()), this.dau = t
        }
        async yml() {
            this.Sml = await this.NewStaticChildViewAsync(this.GetItem(23)
                .GetOwner(), TopPanelWavePlateTip_1.TopPanelWavePlateTip)
        }
        async ZWl() {
            this.XWl = await this.NewStaticChildViewAsync(this.GetItem(42)
                .GetOwner(), TopPanelWavePlateTip_1.TopPanelWavePlateTip)
        }
        async qMl() {
            var t = this.GetItem(24);
            this.BMl = await this.NewDynamicChildViewByResourceId(t, "UiItem_TipWarn", AlertAreaInfoView_1
                .AlertAreaInfoView)
        }
        async JWl() {
            this.YWl = await this.NewStaticChildViewAsync(this.GetItem(41)
                .GetOwner(), GamepadTopPanel_1.GamepadTopPanel)
        }
        async vO_() {
            this.pO_ = await this.NewDynamicChildViewByResourceId(this.GetItem(25), "UiItem_FishingEnter",
                BattleFishingView_1.BattleFishingView), this.Gd_(ControllerHolder_1.ControllerHolder
                .FishingController.IsInFishingShip())
        }
        async jL1() {
            var t = this.GetItem(32);
            this.NL1 = await this.NewDynamicChildViewByResourceId(t, "UiItem_Morale", MoraleExpView_1.MoraleExpView)
        }
        GetGuideUiItemAndUiItemForShowEx(t) {
            var e, i, s;
            if (t && 0 !== t.length) return "MoraleExp" === (e = t[0]) ? (s = this.NL1?.GetGuideUiItem("0")) ? [s,
                    s] : void 0 : "HonamiStoryPlayerLevel" === e ? (s = this.bqm?.GetGuideUiItem("0")) ? [s,
                s] : void 0 : "HonamiStoryMapLevel" === e ? (s = this.zom?.GetGuideUiItem("0"), i = this.zom
                    .GetRootItem(), s ? [i, s] : void 0) : "HonamiStoryLeaveBtn" === e ? (i = this.Rim
                    ?.GetGuideUiItem("0")) ? [i, i] : void 0 : "FlagChallengeBuff" === e ? (s = this.uaC
                    ?.GetRootItem()) ? [s, s] : void 0 : "FlagChallengePause" === e ? (i = this._aC
                    ?.GetRootItem()) ? [i, i] : void 0 : "FlagChallengeMapBar" === e ? (s = this.laC
                    ?.GetLevelBgTextureItem()) ? [s, s] : void 0 : this.pO_?.GetGuideUiItemAndUiItemForShowEx(t)
        }
        async Jom() {
            var t;
            HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon() && (t = this.GetItem(30), this.sQd =
                await this.hkd(t, "/Game/Aki/UI/UIResources/UiFight/Atlas/SP_FightIconBag.SP_FightIconBag",
                    void 0, 10102), this.sQd.BindOnClicked(this.aQd), this.sQd.SetGetOtherHideCallCall(this
                .hQd), this.sQd.SetOtherHide(this.hQd()), this.Rim = await this.NewDynamicChildViewByResourceId(
                    this.GetItem(35), "UiItem_HonamiStoryBtnLeave", BattleHonamiStoryLeaveButton_1
                    .BattleHonamiStoryLeaveButton), this.Het.push(this.Rim), this.zom = await this
                .NewDynamicChildViewByResourceId(this.GetItem(32), "UiItem_HonamiStoryMapLevel",
                    BattleHonamiStoryMapLevelView_1.BattleHonamiStoryMapLevelView), HonamiStoryUtil_1
                .HonamiStoryUtil.CheckInHonamiStoryMainDungeon() || (this.bqm = await this
                    .NewDynamicChildViewByResourceId(t, "UiItem_HonamiStoryMainStateTip",
                        BattleHonamiStoryPlayerStateView_1.BattleHonamiStoryPlayerStateView)))
        }
        async paC() {
            var t;
            ModelManager_1.ModelManager.FlagChallengeBattleModel.IsInFlagChallengeDungeon && (t = this.GetItem(30),
                this._aC = await this.hkd(t, ConfigManager_1.ConfigManager.FlagChallengeConfig
                    .GetMainViewLevelButtonIcon(), void 0, void 0, !0), this._aC.BindOnClicked(this.daC), this
                ._aC.SetGetOtherHideCallCall(this.gaC), this._aC.SetOtherHide(this.gaC()), this.uaC = await this
                .hkd(t, ConfigManager_1.ConfigManager.FlagChallengeConfig.GetMainViewBuffButtonIcon(),
                    "RedDotFlagChallengeBattleBuffNewlyUnlocked", void 0, !0), this.uaC.BindOnClicked(this.maC),
                this.uaC.SetGetOtherHideCallCall(this.gaC), this.uaC.SetOtherHide(this.gaC()), await this.yaC(),
                this.laC = await this.NewDynamicChildViewByResourceId(this.GetItem(32), "UiItem_FlagChallenge",
                    FlagChallengeExpView_1.FlagChallengeExpView), t = this.GetItem(33), this.SJ1 = await this
                .NewDynamicChildViewAsync(t.GetOwner(), MoraleBuffBattleView_1.MoraleBuffBattleView))
        }
        async yaC() {
            var t = {
                    ChildType: 3,
                    RedDotName: void 0,
                    FunctionType: void 0,
                    HideInGamepad: !1,
                    HideByRoleConfig: !0,
                    IconPath: ConfigManager_1.ConfigManager.FlagChallengeConfig.GetMainViewPauseButtonIcon()
                },
                t = await this.NewDynamicChildViewByResourceId(this.RootItem, "UiItem_MoraleFightBtn",
                    CommonTopButtonPanel_1.CommonTopButtonPanel, !1, t);
            this.Het.push(t), this.caC = t, this.caC.BindOnClicked(this.faC), this.caC.SetGetOtherHideCallCall(this
                .gaC), this.caC.SetOtherHide(this.gaC())
        }
        async KWC() {
            this.WWC() && (this.$WC = new BossPilingTopItem_1.BossPilingTopItem, await (this.$WC.ParentLogic = this)
                .$WC.CreateByResourceIdAsync("UiItem_BossPilingGameTop", this.RootItem, !1))
        }
        QWC() {
            var t;
            this.$WC && (t = this.WWC(), this.Vet.SetRoguelikeVisible(!t), t ? (this.Het.forEach(t => {
                t.SetOtherHide(!0)
            }), this.jet.SetOtherHide(!1), this.$WC?.StartShow()) : this.$WC?.EndShow())
        }
        GetPanelItem(t) {
            switch (t) {
                case "PhoneMsgButton":
                    return Info_1.Info.IsInGamepad() ? this.YWl?.GetPanelItem(t) : this.GetItem(38);
                case "EntitySequenceButtonRoot":
                    return Info_1.Info.IsInGamepad() ? this.YWl?.GetPanelItem(t) : this.GetItem(39);
                default:
                    return
            }
        }
        GetPhoneMsgButton() {
            return Info_1.Info.IsInGamepad() ? this.YWl.GetPhoneMsgButton() : this.JOm
        }
    }(exports.TopPanel = TopPanel)
    .vJe = Stats_1.Stat.Create("[BattleView]TopPanelTick");
//# sourceMappingURL=TopPanel.js.map
