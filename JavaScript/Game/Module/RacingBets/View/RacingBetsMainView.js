"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsMainView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    LguiEventSystemManager_1 = require("../../../Ui/LguiEventSystem/LguiEventSystemManager"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    UiManager_1 = require("../../../Ui/UiManager"),
    CommonCurrencyItem_1 = require("../../Common/CommonCurrencyItem"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    DangoManager_1 = require("../../Dango/DangoLogic/DangoManager"),
    InstanceDungeonEntranceController_1 = require("../../InstanceDungeon/InstanceDungeonEntranceController"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    UiCameraAnimationController_1 = require("../../UiCameraAnimation/UiCameraAnimationController"),
    UiCameraAnimationManager_1 = require("../../UiCameraAnimation/UiCameraAnimationManager"),
    UiSceneManager_1 = require("../../UiComponent/UiSceneManager"),
    UiModelUtil_1 = require("../../UiModel/UiModelUtil"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    RacingBetsController_1 = require("../RacingBetsController"),
    RacingBetsDefine_1 = require("../RacingBetsDefine"),
    RacingBetsButtonItem_1 = require("./Item/RacingBetsButtonItem"),
    RacingBetsChampionRewardItem_1 = require("./Item/RacingBetsChampionRewardItem"),
    RacingBetsCostItem_1 = require("./Item/RacingBetsCostItem"),
    RacingBetsDangoBroadcastItem_1 = require("./Item/RacingBetsDangoBroadcastItem"),
    RacingBetsLegMatchResultItem_1 = require("./Item/RacingBetsLegMatchResultItem"),
    RacingBetsLegMatchTabItem_1 = require("./Item/RacingBetsLegMatchTabItem");
class RacingBetsMainView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.UOt = !0, this.mDc = StringUtils_1.EMPTY_STRING, this.fDc = 1, this.rt1 = 0,
            this.ETc = void 0, this.WDC = void 0, this.$r1 = void 0, this.KDC = !1, this.QDC = void 0, this
            .dzp = !1, this.mzp = void 0, this.RTc = void 0, this.ATc = void 0, this.A3o = void 0, this.zxc =
            void 0, this.hM1 = void 0, this.$11 = void 0, this.ly1 = void 0, this.PTc = void 0, this.ot1 = [],
            this.tO1 = [], this.nt1 = [], this.Nd1 = void 0, this.u_p = void 0, this.Pa1 = void 0, this.xa1 =
            void 0, this.Da1 = void 0, this.Ua1 = void 0, this.ka1 = void 0, this.Ba1 = void 0, this.XDC =
            void 0, this.xTc = () => new RacingBetsLegMatchResultItem_1.RacingBetsLegMatchResultItem, this.lM1 =
            void 0, this.gzp = () => {
                this.mzp = void 0, this.ht1()
            }, this.st1 = () => {
                this.CDc(this.ot1, this.WDC)
            }, this.hw1 = () => {
                AudioSystem_1.AudioSystem.PostEvent("play_ui_fx_spl_rsnt_weapon_cam_in")
            }, this.mmo = t => {
                t.HandleName === this.mDc && this.UOt && (RacingBetsController_1.RacingBetsController
                    .TryStartRacingBetsGaming(this.WDC.Id), this.UOt = !1)
            }, this.Vd1 = () => {
                this.ewa()
            }, this.YOp = t => {
                this.IsShowOrShowing && t && t.Id === this.ETc.Id && this.zOp()
            }, this.DTc = () => {
                var t = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventDataPosition(0);
                t && (t = UiSceneManager_1.UiSceneManager.RayTraceDangoActor(t)) && (t = {
                        SelectDangoId: (t.Model?.CheckGetComponent(29))
                            .DangoId,
                        LegMatchData: this.WDC,
                        DangoActorList: this.ot1
                    }, AudioSystem_1.AudioSystem.PostEvent("play_ui_tuanzi_saima_click_large"), UiManager_1
                    .UiManager.OpenView("RacingBetsBettingView", t))
            }, this.lyt = () => {
                var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(497);
                t.FunctionMap.set(2, () => {
                    InstanceDungeonEntranceController_1.InstanceDungeonEntranceController
                        .LeaveInstanceDungeonRequest()
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
            }, this.UTc = () => {
                var t = this.ETc?.GetGroupRewardData(1),
                    i = this.ETc?.GetGroupRewardData(3);
                UiManager_1.UiManager.OpenView("RacingBetsActivityRewardView", [t, i])
            }, this.BTc = () => {
                var t = this.ETc?.GetGroupRewardData(2);
                UiManager_1.UiManager.OpenView("RacingBetsRewardView", [t])
            }, this.kTc = () => {
                UiManager_1.UiManager.OpenView("RacingBetsHistoryView")
            }, this.OTc = () => {
                RacingBetsController_1.RacingBetsController.RacingBetsRankRequest(this.ETc.Id, () => {
                    UiManager_1.UiManager.OpenView("RacingBetsRankView")
                }), ModelManager_1.ModelManager.RacingBetsModel.SetViewRedDotState(LocalStorageDefine_1
                    .ELocalStoragePlayerKey.RacingBetsRankViewRecord)
            }, this.qTc = () => {
                ModelManager_1.ModelManager.RacingBetsModel.SetViewRedDotState(LocalStorageDefine_1
                    .ELocalStoragePlayerKey.RacingBetsMatchViewRecord), UiManager_1.UiManager.OpenView(
                    "RacingBetsMatchView")
            }, this.GTc = () => {
                RacingBetsController_1.RacingBetsController.RacingBetMatchActionRequest(this.ETc.Id, this.WDC
                    .Id), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .RacingBetsReplayGameRecord, this.WDC.Id)
            }, this.W11 = () => {
                var t = this.ETc.GetCurLegMatchData()
                    .Id;
                RacingBetsController_1.RacingBetsController.RacingBetMatchInfoRequest(this.ETc.Id, t)
            }, this.FTc = () => {
                var t;
                0 === this.rt1 || 2 === this.rt1 ? ScrollingTipsController_1.ScrollingTipsController
                    .ShowTipsByTextId("Dango_MainPage_MatchNotStart") : 1 === this.rt1 ? (this.JOp(), t = {
                        SelectDangoId: (this.ot1[0].Model?.CheckGetComponent(29))
                            .DangoId,
                        LegMatchData: this.WDC,
                        DangoActorList: this.ot1
                    }, UiManager_1.UiManager.OpenView("RacingBetsBettingView", t)) : (RacingBetsController_1
                        .RacingBetsController.RacingBetMatchActionRequest(this.ETc.Id, this.WDC.Id),
                        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                            .RacingBetsWatchGameRecord, this.WDC.Id))
            }, this.YDC = () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 78, "[OnClickViewPreviousResult]", [
                    "IsViewingPrev", this.KDC
                ], ["ShowLegId", this.WDC?.Id ?? -1]), this.KDC || this.zDC()
            }, this.JDC = () => {
                var t, i, e;
                Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 78, "[OnClickToBet] enter", [
                    "IsViewingPrev", this.KDC
                ], ["ShowLegId", this.WDC?.Id ?? -1], ["ActualLegId", this.QDC?.Id ?? -1], [
                    "ActualLegState", this.QDC?.GetLegMatchState() ?? -1
                ]), this.KDC && (i = (t = this.QDC)
                    ?.GetLegMatchState() ?? -1, e = t?.GetAllDangoActorDataList()
                    .length ?? 0, void 0 !== t && 1 === i && 0 < e ? (Log_1.Log.CheckInfo() && Log_1.Log
                        .Info("RacingBets", 78, "[OnClickToBet] proceed switch back"), this.JOp(), this
                        .ZDC()) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 78,
                        "[OnClickToBet] block: data not ready", ["ActualLegState", i], ["DangoCount", e]
                        ), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                        "Dango_MainPage_MatchNotOpen")))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [14, UE.UIText],
            [15, UE.UIVerticalLayout],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIText],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIText],
            [22, UE.UITexture],
            [23, UE.UIItem],
            [24, UE.UIText],
            [25, UE.UIItem],
            [26, UE.UIItem],
            [27, UE.UIItem],
            [28, UE.UIItem],
            [29, UE.UIItem],
            [30, UE.UIItem],
            [31, UE.UIText],
            [32, UE.UIButtonComponent],
            [33, UE.UIItem],
            [34, UE.UIButtonComponent],
            [35, UE.UIItem],
            [36, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.DTc],
            [1, this.lyt],
            [32, this.W11],
            [34, this.YDC]
        ]
    }
    async OnBeforeStartAsync() {
        this.ETc = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData(), await this.iqi(), this
            .Oa1()
    }
    async OnBeforeShowAsyncImplementImplement() {
        this.ZOp(), this.$r1 = this.ETc.GetNextLegMatchData(this.WDC.Id), this.rt1 = this.WDC
        .GetLegMatchState(), this.fDc = this.WDC.GetRacingBetsMainViewActorShowType(this.rt1), this.mDc = this
            .WDC.GetMainViewCameraHandleName(this.fDc), await this.gDc(), UiCameraAnimationManager_1
            .UiCameraAnimationManager.PushCameraHandleByHandleName(this.mDc, !0, !0, "1001")
    }
    ZOp() {
        var t = this.ETc.GetCurLegMatchDataIndex(),
            t = this.ETc.GetLegMatchDataByIndex(t),
            i = this.ETc.Id,
            e = this.ETc.GetEndOfMatchLegMatchData(),
            s = 1 === t.GetLegMatchState() ? t : void 0;
        e && s && e.Id !== s.Id ? !ModelManager_1.ModelManager.RacingBetsModel.HasEnteredBettingMainView(i, e
            .Id) || this.KDC && this.WDC?.Id === e.Id ? (this.WDC = e, this.QDC = s, this.KDC = !0) : (this
            .WDC = s, this.QDC = s, this.KDC = !1) : (!e || 1 === (i = this.ETc.GetNextLegMatchData(e.Id))
            ?.GetLegMatchState() ? (this.WDC = t, this.QDC = t) : (this.WDC = e, this.QDC = i ?? t), this
            .KDC = !1)
    }
    async iqi() {
        var t = [];
        this.RTc = new RacingBetsLegMatchTabItem_1.RacingBetsLegMatchTabItem, t.push(this.RTc
                .CreateThenShowByActorAsync(this.GetItem(9)
                    .GetOwner())), this.ATc = new RacingBetsLegMatchTabItem_1.RacingBetsLegMatchTabItem, t.push(
                this.ATc.CreateThenShowByActorAsync(this.GetItem(10)
                    .GetOwner())), this.PTc = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(15), this
                .xTc), this.A3o = new CommonCurrencyItem_1.CommonCurrencyItem, t.push(this.A3o
                .CreateThenShowByActorAsync(this.GetItem(2)
                    .GetOwner())), this.zxc = new RacingBetsCostItem_1.RacingBetsCostItem, t.push(this.zxc
                .CreateThenShowByActorAsync(this.GetItem(23)
                    .GetOwner())), this.hM1 = new RacingBetsCostItem_1.RacingBetsCostItem, t.push(this.hM1
                .CreateThenShowByActorAsync(this.GetItem(33)
                    .GetOwner())), this.Nd1 = new RacingBetsButtonItem_1.RacingBetsButtonItem, t.push(this.Nd1
                .CreateThenShowByActorAsync(this.GetItem(16)
                    .GetOwner())), this.u_p = new RacingBetsButtonItem_1.RacingBetsButtonItem, t.push(this.u_p
                .CreateThenShowByActorAsync(this.GetItem(36)
                    .GetOwner())), this.Pa1 = new RacingBetsButtonItem_1.RacingBetsButtonItem, t.push(this.Pa1
                .CreateThenShowByActorAsync(this.GetItem(26)
                    .GetOwner())), this.xa1 = new RacingBetsButtonItem_1.RacingBetsButtonItem, t.push(this.xa1
                .CreateThenShowByActorAsync(this.GetItem(8)
                    .GetOwner())), this.Da1 = new RacingBetsButtonItem_1.RacingBetsButtonItem, t.push(this.Da1
                .CreateThenShowByActorAsync(this.GetItem(7)
                    .GetOwner())), this.Ua1 = new RacingBetsButtonItem_1.RacingBetsButtonItem, t.push(this.Ua1
                .CreateThenShowByActorAsync(this.GetItem(11)
                    .GetOwner())), this.ka1 = new RacingBetsButtonItem_1.RacingBetsButtonItem, t.push(this.ka1
                .CreateThenShowByActorAsync(this.GetItem(5)
                    .GetOwner())), this.Ba1 = new RacingBetsButtonItem_1.RacingBetsButtonItem, t.push(this.Ba1
                .CreateThenShowByActorAsync(this.GetItem(6)
                    .GetOwner())), this.$11 = new RacingBetsChampionRewardItem_1.RacingBetsChampionRewardItem, t
            .push(this.$11.CreateThenShowByActorAsync(this.GetItem(29)
                .GetOwner())), this.ly1 = new RacingBetsDangoBroadcastItem_1.RacingBetsDangoBroadcastItem, t
            .push(this.ly1.CreateThenShowByActorAsync(this.GetItem(17)
                .GetOwner())), this.XDC = new RacingBetsButtonItem_1.RacingBetsButtonItem, t.push(this.XDC
                .CreateThenShowByActorAsync(this.GetItem(35)
                    .GetOwner())), await Promise.all(t)
    }
    Oa1() {
        this.ka1.BindRedDot("RedDotRacingBetsActivityInternalReward"), this.Ba1.BindRedDot(
                "RedDotRacingBetsActivityReward"), this.Da1.SetRedDotVisible(!1), this.Nd1.SetFunction(this
            .GTc), this.u_p.SetFunction(this.GTc), this.Pa1.SetFunction(this.FTc), this.xa1.SetFunction(this
                .OTc), this.Da1.SetFunction(this.kTc), this.Ua1.SetFunction(this.qTc), this.ka1.SetFunction(this
                .BTc), this.Ba1.SetFunction(this.UTc), this.XDC.SetFunction(this.JDC)
    }
    PushCameraHandle(t, i, e) {
        UiCameraAnimationController_1.UiCameraAnimationController.PushCameraHandle(RacingBetsDefine_1
            .CAMERA_DANGO_PREVIEW_START, i, e)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.hw1),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRacingBetsDangoOddsUpdate, this.st1),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRacingBetsDataRefresh, this.YOp),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRacingBetsRedDotUpdate, this.Vd1),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivateUiCameraAnimationHandle, this.mmo)
    }
    OnBeforeShow() {
        ModelManager_1.ModelManager.RacingBetsModel.IsFinalLegMatch(this.WDC.Id) && 4 === this.rt1 && this
            .PlaySequence("Champion"), this.Hqe()
    }
    OnAfterShow() {
        this.hn1(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRacingBetsViewAfterShow),
            RacingBetsController_1.RacingBetsController.TryOpenRacingBetsLegMatchResultView() || this.UOt || (
                RacingBetsController_1.RacingBetsController.TryStartRacingBetsGaming(this.WDC.Id), 1 === this
                .fDc ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent,
                    "RacingBetsMainSixDango") : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnGuideTriggerEvent, "RacingBetsMainOneDango"))
    }
    Hqe() {
        this.RTc.RefreshUi(this.WDC), this.ATc.RefreshUi(this.$r1), this.ly1.Init(this.WDC), this.tBa(this.ETc),
            this.NTc(this.WDC), this.VTc(this.WDC), this.jTc(this.WDC), this.np1(this.WDC), this.Lu1(this.WDC),
            this.ewa()
    }
    tBa(t) {
        this.A3o.RefreshTemp(t.GetCurrencyItemId(), t.GetCurrencyCount()
            .toString()), this.A3o.SetButtonActive(!1)
    }
    NTc(t) {
        var i = ModelManager_1.ModelManager.RacingBetsModel.IsFinalLegMatch(t.Id),
            e = t.IsLegMatchFinished();
        this.GetItem(27)
            .SetUIActive(!i && e), this.GetItem(28)
            .SetUIActive(i && e), this.GetItem(30)
            .SetUIActive(i && e), this.GetItem(12)
            .SetUIActive(e), e && (i ? this.Q11(t) : this.K11(t))
    }
    K11(t) {
        var i = t.GetLegMatchResultList();
        this.GetText(14)
            .ShowTextNew(t.Name), this.PTc.RefreshByData(i), this.u_p.SetActive(!1), this.Nd1.SetActive(!0)
    }
    Q11(t) {
        this.$11.Refresh(this.ETc.GetSeasonConfig()
            .EndReward);
        t = t.GetChampionDangoId(), t = DangoManager_1.DangoManager.GetDangoData(t);
        this.GetText(31)
            .ShowTextNew(t.NameKey), this.u_p.SetActive(!0), this.Nd1.SetActive(!1)
    }
    VTc(t) {
        var i = this.rt1;
        1 !== i && 2 !== i && 3 !== i ? this.GetItem(19)
            .SetUIActive(!1) : (this.GetItem(19)
                .SetUIActive(!0), t.HasBetting ? (this.GetItem(20)
                    .SetUIActive(!0), this.GetItem(25)
                    .SetUIActive(!1), this.GetText(24)
                    .SetText("×" + t.Odds / 100), i = this.ETc.GetCurrencyItemId(), this.zxc.RefreshUi(i, t
                        .BetGearCash), this.hM1.RefreshUi(i, t.GetOddsRewardCount())) : (this.GetItem(20)
                    .SetUIActive(!1), this.GetItem(25)
                    .SetUIActive(!0)))
    }
    jTc(t) {
        var i, e = t.GetLegMatchState(),
            s = this.GetText(3);
        let h = 0;
        4 === e ? (i = this.$r1) && (h = i.GetLegRemindTime()) : 3 !== e && (h = t.GetLegRemindTime()), 0 ===
            e || 1 === e ? s.ShowTextNew("Dango_MainPage_StatusTime_Bet") : 2 === e ? s.ShowTextNew(
                "Dango_MainPage_StatusTime_Wait") : 3 === e ? s.ShowTextNew("Dango_MainPage_StatusTime_Race") :
            4 !== e && 5 !== e || (ModelManager_1.ModelManager.RacingBetsModel.IsFinalLegMatch(t.Id) ? s
                .ShowTextNew("Dango_MainPage_StatusTime_FinalRaceEnd") : s.ShowTextNew(
                    "Dango_MainPage_StatusTime_Settle")), 0 < h ? ((i = this.GetText(4))
                .SetText(TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(h)
                    .CountDownText), i.SetUIActive(!0)) : this.GetText(4)
            .SetUIActive(!1)
    }
    np1(t) {
        4 === this.rt1 ? AudioSystem_1.AudioSystem.SetState(RacingBetsDefine_1.RACING_BETS_AUDIO_STATE_GROUP,
            "race_finals") : AudioSystem_1.AudioSystem.SetState(RacingBetsDefine_1
            .RACING_BETS_AUDIO_STATE_GROUP, "none")
    }
    Lu1(t) {
        var i, e = 1 === this.rt1,
            s = this.ETc.GetEndOfMatchLegMatchData(),
            s = (this.KDC ? (i = void 0 !== s && s.Id === this.WDC.Id, this.GetButton(34)
                    .RootUIComp.SetUIActive(!1), this.XDC.SetActive(i)) : (i = e && void 0 !== s, this
                    .GetButton(34)
                    .RootUIComp.SetUIActive(i), this.XDC.SetActive(!1)), this.GetButton(0)
                .SetSelfInteractive(e && !this.KDC), this.ETc.GetCurLegMatchData()
                .GetLegMatchState());
        this.GetButton(32)
            .RootUIComp.SetUIActive(5 !== s && 4 !== s && !this.KDC), this.Pa1.SetActive(5 !== s && 4 !== s && !
                this.KDC)
    }
    ewa() {
        if (this.WDC) {
            var i = this.WDC.GetLegMatchState(),
                e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .RacingBetsMatchViewRecord),
                e = (this.Ua1.SetRedDotVisible(!(e?.HasViewed ?? !0)), LocalStorage_1.LocalStorage.GetPlayer(
                    LocalStorageDefine_1.ELocalStoragePlayerKey.RacingBetsRankViewRecord)),
                s = this.ETc.CheckRankOpen(),
                e = (this.xa1.SetRedDotVisible(!(e?.HasViewed ?? !0) && s), LocalStorage_1.LocalStorage
                    .GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RacingBetsReplayGameRecord) ?? 0),
                s = 4 === i && this.WDC.Id > e;
            this.Nd1.SetRedDotVisible(s), this.u_p.SetRedDotVisible(s);
            let t = !1;
            e = this.WDC.BetDangoId, e = (1 === i ? t = 0 === e : 3 === i && (s = LocalStorage_1.LocalStorage
                    .GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RacingBetsWatchGameRecord) ?? 0,
                    t = this.WDC.Id > s), this.Pa1.SetRedDotVisible(t), this.KDC && void 0 !== this.QDC &&
                1 === this.QDC.GetLegMatchState() && 0 === this.QDC.BetDangoId);
            this.XDC.SetRedDotVisible(e)
        }
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.hw1),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRacingBetsDangoOddsUpdate, this.st1),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRacingBetsDataRefresh, this.YOp),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRacingBetsRedDotUpdate, this.Vd1),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivateUiCameraAnimationHandle, this
                .mmo)
    }
    PopCameraHandle(t, i, e, s) {
        UiCameraAnimationController_1.UiCameraAnimationController.PopCameraHandle(RacingBetsDefine_1
            .CAMERA_DANGO_PREVIEW_START, i, e, s)
    }
    OnBeforeHide() {
        this.pDc(this.ot1, !1)
    }
    OnAfterHide() {
        this.lM1 && (UiModelUtil_1.UiModelUtil.SelectDangoActor(this.lM1, !1), this.lM1 = void 0)
    }
    OnBeforeDestroy() {
        this.mzp && (TimerSystem_1.RealTimeTimerSystem.Remove(this.mzp), this.mzp = void 0), this.a3c()
    }
    async gDc() {
        var t;
        0 === this.fDc ? (this._t1(), this.tO1 = [], t = this.WDC.GetChampionDangoActorData(), this.lt1(), this
            .nt1 = await UiSceneManager_1.UiSceneManager.LoadDangoActorList([t])) : (this.lt1(), 0 < (t =
                this.WDC.GetAllDangoActorDataList())
            .length && this.tO1 === t && this.ot1.length === t.length || (this._t1(), this.tO1 = t, this
                .ot1 = await UiSceneManager_1.UiSceneManager.LoadDangoActorList(this.tO1)))
    }
    hn1() {
        0 !== this.fDc ? (this.CDc(this.ot1, this.WDC), this.pDc(this.ot1, !this.KDC)) : this.pDc(this.ot1, !1)
    }
    CDc(i, e) {
        var s = 2 === e.Type;
        for (let t = 0; t < i.length - 1; t++) {
            var h, a = i[t],
                n = a.Model.CheckGetComponent(29),
                r = n.DangoId;
            1 === (ConfigManager_1.ConfigManager.DangoConfig?.GetDangoById(r))
                ?.Type || (r = e.GetDangoActorData(r), a = a.Model.CheckGetComponent(30), h = s ? t + 1 : 0, n =
                    e.BetDangoId === n.DangoId, a.SetOffset(r.DangoOffset ?? 0), a.Refresh(r.Odds / 100, h, n))
        }
    }
    pDc(t, i) {
        for (const s of t) {
            var e = s.Model.CheckGetComponent(29),
                e = 1 === (ConfigManager_1.ConfigManager.DangoConfig?.GetDangoById(e.DangoId))
                ?.Type;
            s.Model.CheckGetComponent(30)
                .SetVisible(!e && i)
        }
    }
    a3c() {
        this._t1(), this.lt1()
    }
    _t1() {
        if (0 !== this.ot1.length) {
            for (const t of this.ot1) UiSceneManager_1.UiSceneManager.DestroyDangoActor(t);
            this.ot1 = []
        }
    }
    lt1() {
        if (0 !== this.nt1.length) {
            for (const t of this.nt1) UiSceneManager_1.UiSceneManager.DestroyDangoActor(t);
            this.nt1 = []
        }
    }
    OnTick(t) {
        var i;
        this.jTc(this.WDC), this.ly1.OnTick(t), this._M1(), ModelManager_1.ModelManager.RacingBetsModel
            .UseGmState || (this.KDC ? (t = this.ETc.GetEndOfMatchLegMatchData()) && t.Id === this.WDC.Id || (
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 78,
                        "[OnTick] AutoSwitchBack triggered", ["endOfMatchLegId", t?.Id ?? -1], ["ShowLegId",
                            this.WDC.Id
                        ]), this.ZDC()) : !(t = this.ETc.GetCurLegMatchData()) || t.GetLegMatchState() === this
                .rt1 && t.Id === this.WDC.Id || this.dzp || (this.dzp = !0, t = t.Id !== this.WDC.Id, i =
                    void 0 !== this.ETc.GetEndOfMatchLegMatchData(), t && !i ? this.mzp = TimerSystem_1
                    .RealTimeTimerSystem.Delay(this.gzp, 1e4) : this.ht1()))
    }
    _M1() {
        var t;
        Info_1.Info.IsInKeyBoard() && (t = this.WDC.GetLegMatchState(), this.IsShowOrShowing && 1 === t ? (t =
            LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventDataPosition(0)) && (t =
            UiSceneManager_1.UiSceneManager.RayTraceDangoActor(t)) !== this.lM1 && (t ? (this.lM1 &&
            UiModelUtil_1.UiModelUtil.SelectDangoActor(this.lM1, !1), this.lM1 = t, UiModelUtil_1
            .UiModelUtil.SelectDangoActor(this.lM1, !0)) : (this.lM1 && UiModelUtil_1.UiModelUtil
            .SelectDangoActor(this.lM1, !1), this.lM1 = void 0)) : this.lM1 && (UiModelUtil_1
            .UiModelUtil.SelectDangoActor(this.lM1, !1), this.lM1 = void 0))
    }
    async ht1() {
        try {
            await RacingBetsController_1.RacingBetsController.RacingBetsMatchInfoRequestAsync(this.ETc.Id),
                await this.zOp(), ModelManager_1.ModelManager.RacingBetsModel.IsFinalLegMatch(this.WDC.Id) &&
                4 === this.rt1 && this.PlaySequence("Champion")
        } finally {
            this.dzp = !1
        }
    }
    async zOp() {
        var t = this.WDC.Id,
            i = this.rt1,
            e = this.fDc,
            s = this.KDC,
            h = (this.ZOp(), this.$r1 = this.ETc.GetNextLegMatchData(this.WDC.Id), this.rt1 = this.WDC
                .GetLegMatchState(), this.fDc = this.WDC.GetRacingBetsMainViewActorShowType(this.rt1), 0 ===
                this.fDc ? 1 : this.WDC.GetAllDangoActorDataList()
                .length),
            a = (0 === this.fDc ? this.nt1 : this.ot1)
            .length;
        t === this.WDC.Id && i === this.rt1 && e === this.fDc && s === this.KDC ? (0 < h && h !== a &&
            await this.gDc(), this.Hqe(), this.hn1()) : (UiLayer_1.UiLayer.SetShowMaskLayer(
                "RacingBetsMainView", !0), await this.gDc(), this.Hqe(), this.hn1(), this.mDc = this.WDC
            .GetMainViewCameraHandleName(this.fDc), UiCameraAnimationManager_1.UiCameraAnimationManager
            .PushCameraHandleByHandleName(this.mDc, !0, !0, "1001"), UiLayer_1.UiLayer.SetShowMaskLayer(
                "RacingBetsMainView", !1))
    }
    async zDC() {
        var t = this.ETc.GetEndOfMatchLegMatchData();
        t ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 78, "[SwitchToViewPrev] begin", [
                    "PrevShowLegId", this.WDC.Id
                ], ["endOfMatchLegId", t.Id]), UiLayer_1.UiLayer.SetShowMaskLayer("RacingBetsMainView", !0),
                this.QDC = this.WDC, this.KDC = !0, this.WDC = t, this.$r1 = this.ETc.GetNextLegMatchData(this
                    .WDC.Id), this.rt1 = t.GetLegMatchState(), this.fDc = this.WDC
                .GetRacingBetsMainViewActorShowType(this.rt1), await this.gDc(), this.Hqe(), this.hn1(), this
                .mDc = this.WDC.GetMainViewCameraHandleName(this.fDc), UiCameraAnimationManager_1
                .UiCameraAnimationManager.PushCameraHandleByHandleName(this.mDc, !0, !0, "1001"), UiLayer_1
                .UiLayer.SetShowMaskLayer("RacingBetsMainView", !1), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "RacingBets", 78, "[SwitchToViewPrev] end", ["ShowLegId", this.WDC.Id], ["ActualLegId", this
                        .QDC.Id
                    ], ["ActualLegState", this.QDC.GetLegMatchState()])) : Log_1.Log.CheckInfo() && Log_1.Log
            .Info("RacingBets", 78, "[SwitchToViewPrev] abort: no endOfMatchLeg")
    }
    async ZDC() {
        this.KDC ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 78, "[SwitchBack] begin", [
                "PrevShowLegId", this.WDC.Id
            ], ["ActualLegId", this.QDC?.Id ?? -1], ["ActualLegState", this.QDC?.GetLegMatchState() ?? -
                1
            ]), UiLayer_1.UiLayer.SetShowMaskLayer("RacingBetsMainView", !0), this.ETc
            .CheckLegMatchIsCloseSettle(this.WDC.Id) || RacingBetsController_1.RacingBetsController
            .RacingBetsCloseSettleMenuRequest(this.WDC.Id), this.WDC = this.QDC, this.$r1 = this.ETc
            .GetNextLegMatchData(this.WDC.Id), this.KDC = !1, this.rt1 = this.WDC.GetLegMatchState(), this
            .fDc = this.WDC.GetRacingBetsMainViewActorShowType(this.rt1), await this.gDc(), this.Hqe(), this
            .hn1(), this.mDc = this.WDC.GetMainViewCameraHandleName(this.fDc), UiCameraAnimationManager_1
            .UiCameraAnimationManager.PushCameraHandleByHandleName(this.mDc, !0, !0, "1001"), UiLayer_1
            .UiLayer.SetShowMaskLayer("RacingBetsMainView", !1), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "RacingBets", 78, "[SwitchBack] end", ["ShowLegId", this.WDC.Id], ["ShowLegState", this.rt1]
                )) : Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 78,
            "[SwitchBack] abort: not viewing prev")
    }
    JOp() {
        var t = this.ETc.GetEndOfMatchLegMatchData();
        t && ModelManager_1.ModelManager.RacingBetsModel.MarkBettingMainViewEntered(this.ETc.Id, t.Id)
    }
}
exports.RacingBetsMainView = RacingBetsMainView;
//# sourceMappingURL=RacingBetsMainView.js.map
