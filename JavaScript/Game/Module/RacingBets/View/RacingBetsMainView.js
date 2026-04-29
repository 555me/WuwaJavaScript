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
        super(...arguments), this.UOt = !0, this.mDc = StringUtils_1.EMPTY_STRING, this.fDc = 1, this.rt1 = 0, this.ETc = void 0, this.YbC = void 0, this.$r1 = void 0, this.zbC = !1, this.JbC = void 0, this.Hpp = !1, this.jpp = void 0, this.RTc = void 0, this.ATc = void 0, this.A3o = void 0, this.zxc = void 0, this.hM1 = void 0, this.$11 = void 0, this.ly1 = void 0, this.PTc = void 0, this.ot1 = [], this.tO1 = [], this.nt1 = [], this.Nd1 = void 0, this.Dtp = void 0, this.Pa1 = void 0, this.xa1 = void 0, this.Da1 = void 0, this.Ua1 = void 0, this.ka1 = void 0, this.Ba1 = void 0, this.ZbC = void 0, this.xTc = () => new RacingBetsLegMatchResultItem_1.RacingBetsLegMatchResultItem, this.lM1 = void 0, this.$pp = () => {
            this.jpp = void 0, this.ht1()
        }, this.st1 = () => {
            this.CDc(this.ot1, this.YbC)
        }, this.hw1 = () => {
            AudioSystem_1.AudioSystem.PostEvent("play_ui_fx_spl_rsnt_weapon_cam_in")
        }, this.mmo = t => {
            t.HandleName === this.mDc && this.UOt && (RacingBetsController_1.RacingBetsController.TryStartRacingBetsGaming(this.YbC.Id), this.UOt = !1)
        }, this.Vd1 = () => {
            this.ewa()
        }, this.rgp = t => {
            this.IsShowOrShowing && t && t.Id === this.ETc.Id && this.ogp()
        }, this.DTc = () => {
            var t = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventDataPosition(0);
            t && (t = UiSceneManager_1.UiSceneManager.RayTraceDangoActor(t)) && (t = {
                SelectDangoId: (t.Model?.CheckGetComponent(28)).DangoId,
                LegMatchData: this.YbC,
                DangoActorList: this.ot1
            }, AudioSystem_1.AudioSystem.PostEvent("play_ui_tuanzi_saima_click_large"), UiManager_1.UiManager.OpenView("RacingBetsBettingView", t))
        }, this.lyt = () => {
            var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(497);
            t.FunctionMap.set(2, () => {
                InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.LeaveInstanceDungeonRequest()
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
            }), ModelManager_1.ModelManager.RacingBetsModel.SetViewRedDotState(LocalStorageDefine_1.ELocalStoragePlayerKey.RacingBetsRankViewRecord)
        }, this.qTc = () => {
            ModelManager_1.ModelManager.RacingBetsModel.SetViewRedDotState(LocalStorageDefine_1.ELocalStoragePlayerKey.RacingBetsMatchViewRecord), UiManager_1.UiManager.OpenView("RacingBetsMatchView")
        }, this.GTc = () => {
            RacingBetsController_1.RacingBetsController.RacingBetMatchActionRequest(this.ETc.Id, this.YbC.Id), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RacingBetsReplayGameRecord, this.YbC.Id)
        }, this.W11 = () => {
            var t = this.ETc.GetCurLegMatchData().Id;
            RacingBetsController_1.RacingBetsController.RacingBetMatchInfoRequest(this.ETc.Id, t)
        }, this.FTc = () => {
            var t;
            0 === this.rt1 || 2 === this.rt1 ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Dango_MainPage_MatchNotStart") : 1 === this.rt1 ? (this.ngp(), t = {
                SelectDangoId: (this.ot1[0].Model?.CheckGetComponent(28)).DangoId,
                LegMatchData: this.YbC,
                DangoActorList: this.ot1
            }, UiManager_1.UiManager.OpenView("RacingBetsBettingView", t)) : (RacingBetsController_1.RacingBetsController.RacingBetMatchActionRequest(this.ETc.Id, this.YbC.Id), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RacingBetsWatchGameRecord, this.YbC.Id))
        }, this.ewC = () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 78, "[OnClickViewPreviousResult]", ["IsViewingPrev", this.zbC], ["ShowLegId", this.YbC?.Id ?? -1]), this.zbC || this.twC()
        }, this.iwC = () => {
            var t, i, e;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 78, "[OnClickToBet] enter", ["IsViewingPrev", this.zbC], ["ShowLegId", this.YbC?.Id ?? -1], ["ActualLegId", this.JbC?.Id ?? -1], ["ActualLegState", this.JbC?.GetLegMatchState() ?? -1]), this.zbC && (i = (t = this.JbC)?.GetLegMatchState() ?? -1, e = t?.GetAllDangoActorDataList().length ?? 0, void 0 !== t && 1 === i && 0 < e ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 78, "[OnClickToBet] proceed switch back"), this.ngp(), this.rwC()) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 78, "[OnClickToBet] block: data not ready", ["ActualLegState", i], ["DangoCount", e]), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Dango_MainPage_MatchNotOpen")))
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
            [34, this.ewC]
        ]
    }
    async OnBeforeStartAsync() {
        this.ETc = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData(), await this.iqi(), this.Oa1()
    }
    async OnBeforeShowAsyncImplementImplement() {
        this.sgp(), this.$r1 = this.ETc.GetNextLegMatchData(this.YbC.Id), this.rt1 = this.YbC.GetLegMatchState(), this.fDc = this.YbC.GetRacingBetsMainViewActorShowType(this.rt1), this.mDc = this.YbC.GetMainViewCameraHandleName(this.fDc), await this.gDc(), UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(this.mDc, !0, !0, "1001")
    }
    sgp() {
        var t = this.ETc.GetCurLegMatchDataIndex(),
            t = this.ETc.GetLegMatchDataByIndex(t),
            i = this.ETc.Id,
            e = this.ETc.GetEndOfMatchLegMatchData(),
            s = 1 === t.GetLegMatchState() ? t : void 0;
        e && s && e.Id !== s.Id ? !ModelManager_1.ModelManager.RacingBetsModel.HasEnteredBettingMainView(i, e.Id) || this.zbC && this.YbC?.Id === e.Id ? (this.YbC = e, this.JbC = s, this.zbC = !0) : (this.YbC = s, this.JbC = s, this.zbC = !1) : (!e || 1 === (i = this.ETc.GetNextLegMatchData(e.Id))?.GetLegMatchState() ? (this.YbC = t, this.JbC = t) : (this.YbC = e, this.JbC = i ?? t), this.zbC = !1)
    }
    async iqi() {
        var t = [];
        this.RTc = new RacingBetsLegMatchTabItem_1.RacingBetsLegMatchTabItem, t.push(this.RTc.CreateThenShowByActorAsync(this.GetItem(9).GetOwner())), this.ATc = new RacingBetsLegMatchTabItem_1.RacingBetsLegMatchTabItem, t.push(this.ATc.CreateThenShowByActorAsync(this.GetItem(10).GetOwner())), this.PTc = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(15), this.xTc), this.A3o = new CommonCurrencyItem_1.CommonCurrencyItem, t.push(this.A3o.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())), this.zxc = new RacingBetsCostItem_1.RacingBetsCostItem, t.push(this.zxc.CreateThenShowByActorAsync(this.GetItem(23).GetOwner())), this.hM1 = new RacingBetsCostItem_1.RacingBetsCostItem, t.push(this.hM1.CreateThenShowByActorAsync(this.GetItem(33).GetOwner())), this.Nd1 = new RacingBetsButtonItem_1.RacingBetsButtonItem, t.push(this.Nd1.CreateThenShowByActorAsync(this.GetItem(16).GetOwner())), this.Dtp = new RacingBetsButtonItem_1.RacingBetsButtonItem, t.push(this.Dtp.CreateThenShowByActorAsync(this.GetItem(36).GetOwner())), this.Pa1 = new RacingBetsButtonItem_1.RacingBetsButtonItem, t.push(this.Pa1.CreateThenShowByActorAsync(this.GetItem(26).GetOwner())), this.xa1 = new RacingBetsButtonItem_1.RacingBetsButtonItem, t.push(this.xa1.CreateThenShowByActorAsync(this.GetItem(8).GetOwner())), this.Da1 = new RacingBetsButtonItem_1.RacingBetsButtonItem, t.push(this.Da1.CreateThenShowByActorAsync(this.GetItem(7).GetOwner())), this.Ua1 = new RacingBetsButtonItem_1.RacingBetsButtonItem, t.push(this.Ua1.CreateThenShowByActorAsync(this.GetItem(11).GetOwner())), this.ka1 = new RacingBetsButtonItem_1.RacingBetsButtonItem, t.push(this.ka1.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())), this.Ba1 = new RacingBetsButtonItem_1.RacingBetsButtonItem, t.push(this.Ba1.CreateThenShowByActorAsync(this.GetItem(6).GetOwner())), this.$11 = new RacingBetsChampionRewardItem_1.RacingBetsChampionRewardItem, t.push(this.$11.CreateThenShowByActorAsync(this.GetItem(29).GetOwner())), this.ly1 = new RacingBetsDangoBroadcastItem_1.RacingBetsDangoBroadcastItem, t.push(this.ly1.CreateThenShowByActorAsync(this.GetItem(17).GetOwner())), this.ZbC = new RacingBetsButtonItem_1.RacingBetsButtonItem, t.push(this.ZbC.CreateThenShowByActorAsync(this.GetItem(35).GetOwner())), await Promise.all(t)
    }
    Oa1() {
        this.ka1.BindRedDot("RedDotRacingBetsActivityInternalReward"), this.Ba1.BindRedDot("RedDotRacingBetsActivityReward"), this.Da1.SetRedDotVisible(!1), this.Nd1.SetFunction(this.GTc), this.Dtp.SetFunction(this.GTc), this.Pa1.SetFunction(this.FTc), this.xa1.SetFunction(this.OTc), this.Da1.SetFunction(this.kTc), this.Ua1.SetFunction(this.qTc), this.ka1.SetFunction(this.BTc), this.Ba1.SetFunction(this.UTc), this.ZbC.SetFunction(this.iwC)
    }
    PushCameraHandle(t, i, e) {
        UiCameraAnimationController_1.UiCameraAnimationController.PushCameraHandle(RacingBetsDefine_1.CAMERA_DANGO_PREVIEW_START, i, e)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.hw1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRacingBetsDangoOddsUpdate, this.st1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRacingBetsDataRefresh, this.rgp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRacingBetsRedDotUpdate, this.Vd1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivateUiCameraAnimationHandle, this.mmo)
    }
    OnBeforeShow() {
        ModelManager_1.ModelManager.RacingBetsModel.IsFinalLegMatch(this.YbC.Id) && 4 === this.rt1 && this.PlaySequence("Champion"), this.Hqe()
    }
    OnAfterShow() {
        this.hn1(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRacingBetsViewAfterShow), RacingBetsController_1.RacingBetsController.TryOpenRacingBetsLegMatchResultView() || this.UOt || (RacingBetsController_1.RacingBetsController.TryStartRacingBetsGaming(this.YbC.Id), 1 === this.fDc ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "RacingBetsMainSixDango") : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "RacingBetsMainOneDango"))
    }
    Hqe() {
        this.RTc.RefreshUi(this.YbC), this.ATc.RefreshUi(this.$r1), this.ly1.Init(this.YbC), this.tBa(this.ETc), this.NTc(this.YbC), this.VTc(this.YbC), this.jTc(this.YbC), this.np1(this.YbC), this.Lu1(this.YbC), this.ewa()
    }
    tBa(t) {
        this.A3o.RefreshTemp(t.GetCurrencyItemId(), t.GetCurrencyCount().toString()), this.A3o.SetButtonActive(!1)
    }
    NTc(t) {
        var i = ModelManager_1.ModelManager.RacingBetsModel.IsFinalLegMatch(t.Id),
            e = t.IsLegMatchFinished();
        this.GetItem(27).SetUIActive(!i && e), this.GetItem(28).SetUIActive(i && e), this.GetItem(30).SetUIActive(i && e), this.GetItem(12).SetUIActive(e), e && (i ? this.Q11(t) : this.K11(t))
    }
    K11(t) {
        var i = t.GetLegMatchResultList();
        this.GetText(14).ShowTextNew(t.Name), this.PTc.RefreshByData(i), this.Dtp.SetActive(!1), this.Nd1.SetActive(!0)
    }
    Q11(t) {
        this.$11.Refresh(this.ETc.GetSeasonConfig().EndReward);
        t = t.GetChampionDangoId(), t = DangoManager_1.DangoManager.GetDangoData(t);
        this.GetText(31).ShowTextNew(t.NameKey), this.Dtp.SetActive(!0), this.Nd1.SetActive(!1)
    }
    VTc(t) {
        var i = this.rt1;
        1 !== i && 2 !== i && 3 !== i ? this.GetItem(19).SetUIActive(!1) : (this.GetItem(19).SetUIActive(!0), t.HasBetting ? (this.GetItem(20).SetUIActive(!0), this.GetItem(25).SetUIActive(!1), this.GetText(24).SetText("×" + t.Odds / 100), i = this.ETc.GetCurrencyItemId(), this.zxc.RefreshUi(i, t.BetGearCash), this.hM1.RefreshUi(i, t.GetOddsRewardCount())) : (this.GetItem(20).SetUIActive(!1), this.GetItem(25).SetUIActive(!0)))
    }
    jTc(t) {
        var i, e = t.GetLegMatchState(),
            s = this.GetText(3);
        let h = 0;
        4 === e ? (i = this.$r1) && (h = i.GetLegRemindTime()) : 3 !== e && (h = t.GetLegRemindTime()), 0 === e || 1 === e ? s.ShowTextNew("Dango_MainPage_StatusTime_Bet") : 2 === e ? s.ShowTextNew("Dango_MainPage_StatusTime_Wait") : 3 === e ? s.ShowTextNew("Dango_MainPage_StatusTime_Race") : 4 !== e && 5 !== e || (ModelManager_1.ModelManager.RacingBetsModel.IsFinalLegMatch(t.Id) ? s.ShowTextNew("Dango_MainPage_StatusTime_FinalRaceEnd") : s.ShowTextNew("Dango_MainPage_StatusTime_Settle")), 0 < h ? ((i = this.GetText(4)).SetText(TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(h).CountDownText), i.SetUIActive(!0)) : this.GetText(4).SetUIActive(!1)
    }
    np1(t) {
        4 === this.rt1 ? AudioSystem_1.AudioSystem.SetState(RacingBetsDefine_1.RACING_BETS_AUDIO_STATE_GROUP, "race_finals") : AudioSystem_1.AudioSystem.SetState(RacingBetsDefine_1.RACING_BETS_AUDIO_STATE_GROUP, "none")
    }
    Lu1(t) {
        var i, e = 1 === this.rt1,
            s = this.ETc.GetEndOfMatchLegMatchData(),
            s = (this.zbC ? (i = void 0 !== s && s.Id === this.YbC.Id, this.GetButton(34).RootUIComp.SetUIActive(!1), this.ZbC.SetActive(i)) : (i = e && void 0 !== s, this.GetButton(34).RootUIComp.SetUIActive(i), this.ZbC.SetActive(!1)), this.GetButton(0).SetSelfInteractive(e && !this.zbC), this.ETc.GetCurLegMatchData().GetLegMatchState());
        this.GetButton(32).RootUIComp.SetUIActive(5 !== s && 4 !== s && !this.zbC), this.Pa1.SetActive(5 !== s && 4 !== s && !this.zbC)
    }
    ewa() {
        if (this.YbC) {
            var i = this.YbC.GetLegMatchState(),
                e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RacingBetsMatchViewRecord),
                e = (this.Ua1.SetRedDotVisible(!(e?.HasViewed ?? !0)), LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RacingBetsRankViewRecord)),
                s = this.ETc.CheckRankOpen(),
                e = (this.xa1.SetRedDotVisible(!(e?.HasViewed ?? !0) && s), LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RacingBetsReplayGameRecord) ?? 0),
                s = 4 === i && this.YbC.Id > e;
            this.Nd1.SetRedDotVisible(s), this.Dtp.SetRedDotVisible(s);
            let t = !1;
            e = this.YbC.BetDangoId, e = (1 === i ? t = 0 === e : 3 === i && (s = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RacingBetsWatchGameRecord) ?? 0, t = this.YbC.Id > s), this.Pa1.SetRedDotVisible(t), this.zbC && void 0 !== this.JbC && 1 === this.JbC.GetLegMatchState() && 0 === this.JbC.BetDangoId);
            this.ZbC.SetRedDotVisible(e)
        }
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.hw1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRacingBetsDangoOddsUpdate, this.st1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRacingBetsDataRefresh, this.rgp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRacingBetsRedDotUpdate, this.Vd1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivateUiCameraAnimationHandle, this.mmo)
    }
    PopCameraHandle(t, i, e, s) {
        UiCameraAnimationController_1.UiCameraAnimationController.PopCameraHandle(RacingBetsDefine_1.CAMERA_DANGO_PREVIEW_START, i, e, s)
    }
    OnBeforeHide() {
        this.pDc(this.ot1, !1)
    }
    OnAfterHide() {
        this.lM1 && (UiModelUtil_1.UiModelUtil.SelectDangoActor(this.lM1, !1), this.lM1 = void 0)
    }
    OnBeforeDestroy() {
        this.jpp && (TimerSystem_1.RealTimeTimerSystem.Remove(this.jpp), this.jpp = void 0), this.a3c()
    }
    async gDc() {
        var t;
        0 === this.fDc ? (this._t1(), this.tO1 = [], t = this.YbC.GetChampionDangoActorData(), this.lt1(), this.nt1 = await UiSceneManager_1.UiSceneManager.LoadDangoActorList([t])) : (this.lt1(), 0 < (t = this.YbC.GetAllDangoActorDataList()).length && this.tO1 === t && this.ot1.length === t.length || (this._t1(), this.tO1 = t, this.ot1 = await UiSceneManager_1.UiSceneManager.LoadDangoActorList(this.tO1)))
    }
    hn1() {
        0 !== this.fDc ? (this.CDc(this.ot1, this.YbC), this.pDc(this.ot1, !this.zbC)) : this.pDc(this.ot1, !1)
    }
    CDc(i, e) {
        var s = 2 === e.Type;
        for (let t = 0; t < i.length - 1; t++) {
            var h, a = i[t],
                n = a.Model.CheckGetComponent(28),
                r = n.DangoId;
            1 === (ConfigManager_1.ConfigManager.DangoConfig?.GetDangoById(r))?.Type || (r = e.GetDangoActorData(r), a = a.Model.CheckGetComponent(29), h = s ? t + 1 : 0, n = e.BetDangoId === n.DangoId, a.SetOffset(r.DangoOffset ?? 0), a.Refresh(r.Odds / 100, h, n))
        }
    }
    pDc(t, i) {
        for (const s of t) {
            var e = s.Model.CheckGetComponent(28),
                e = 1 === (ConfigManager_1.ConfigManager.DangoConfig?.GetDangoById(e.DangoId))?.Type;
            s.Model.CheckGetComponent(29).SetVisible(!e && i)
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
        this.jTc(this.YbC), this.ly1.OnTick(t), this._M1(), ModelManager_1.ModelManager.RacingBetsModel.UseGmState || (this.zbC ? (t = this.ETc.GetEndOfMatchLegMatchData()) && t.Id === this.YbC.Id || (Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 78, "[OnTick] AutoSwitchBack triggered", ["endOfMatchLegId", t?.Id ?? -1], ["ShowLegId", this.YbC.Id]), this.rwC()) : !(t = this.ETc.GetCurLegMatchData()) || t.GetLegMatchState() === this.rt1 && t.Id === this.YbC.Id || this.Hpp || (this.Hpp = !0, t = t.Id !== this.YbC.Id, i = void 0 !== this.ETc.GetEndOfMatchLegMatchData(), t && !i ? this.jpp = TimerSystem_1.RealTimeTimerSystem.Delay(this.$pp, 1e4) : this.ht1()))
    }
    _M1() {
        var t;
        Info_1.Info.IsInKeyBoard() && (t = this.YbC.GetLegMatchState(), this.IsShowOrShowing && 1 === t ? (t = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventDataPosition(0)) && (t = UiSceneManager_1.UiSceneManager.RayTraceDangoActor(t)) !== this.lM1 && (t ? (this.lM1 && UiModelUtil_1.UiModelUtil.SelectDangoActor(this.lM1, !1), this.lM1 = t, UiModelUtil_1.UiModelUtil.SelectDangoActor(this.lM1, !0)) : (this.lM1 && UiModelUtil_1.UiModelUtil.SelectDangoActor(this.lM1, !1), this.lM1 = void 0)) : this.lM1 && (UiModelUtil_1.UiModelUtil.SelectDangoActor(this.lM1, !1), this.lM1 = void 0))
    }
    async ht1() {
        try {
            await RacingBetsController_1.RacingBetsController.RacingBetsMatchInfoRequestAsync(this.ETc.Id), await this.ogp(), ModelManager_1.ModelManager.RacingBetsModel.IsFinalLegMatch(this.YbC.Id) && 4 === this.rt1 && this.PlaySequence("Champion")
        } finally {
            this.Hpp = !1
        }
    }
    async ogp() {
        var t = this.YbC.Id,
            i = this.rt1,
            e = this.fDc,
            s = this.zbC,
            h = (this.sgp(), this.$r1 = this.ETc.GetNextLegMatchData(this.YbC.Id), this.rt1 = this.YbC.GetLegMatchState(), this.fDc = this.YbC.GetRacingBetsMainViewActorShowType(this.rt1), 0 === this.fDc ? 1 : this.YbC.GetAllDangoActorDataList().length),
            a = (0 === this.fDc ? this.nt1 : this.ot1).length;
        t === this.YbC.Id && i === this.rt1 && e === this.fDc && s === this.zbC ? (0 < h && h !== a && await this.gDc(), this.Hqe(), this.hn1()) : (UiLayer_1.UiLayer.SetShowMaskLayer("RacingBetsMainView", !0), await this.gDc(), this.Hqe(), this.hn1(), this.mDc = this.YbC.GetMainViewCameraHandleName(this.fDc), UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(this.mDc, !0, !0, "1001"), UiLayer_1.UiLayer.SetShowMaskLayer("RacingBetsMainView", !1))
    }
    async twC() {
        var t = this.ETc.GetEndOfMatchLegMatchData();
        t ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 78, "[SwitchToViewPrev] begin", ["PrevShowLegId", this.YbC.Id], ["endOfMatchLegId", t.Id]), UiLayer_1.UiLayer.SetShowMaskLayer("RacingBetsMainView", !0), this.JbC = this.YbC, this.zbC = !0, this.YbC = t, this.$r1 = this.ETc.GetNextLegMatchData(this.YbC.Id), this.rt1 = t.GetLegMatchState(), this.fDc = this.YbC.GetRacingBetsMainViewActorShowType(this.rt1), await this.gDc(), this.Hqe(), this.hn1(), this.mDc = this.YbC.GetMainViewCameraHandleName(this.fDc), UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(this.mDc, !0, !0, "1001"), UiLayer_1.UiLayer.SetShowMaskLayer("RacingBetsMainView", !1), Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 78, "[SwitchToViewPrev] end", ["ShowLegId", this.YbC.Id], ["ActualLegId", this.JbC.Id], ["ActualLegState", this.JbC.GetLegMatchState()])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 78, "[SwitchToViewPrev] abort: no endOfMatchLeg")
    }
    async rwC() {
        this.zbC ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 78, "[SwitchBack] begin", ["PrevShowLegId", this.YbC.Id], ["ActualLegId", this.JbC?.Id ?? -1], ["ActualLegState", this.JbC?.GetLegMatchState() ?? -1]), UiLayer_1.UiLayer.SetShowMaskLayer("RacingBetsMainView", !0), this.ETc.CheckLegMatchIsCloseSettle(this.YbC.Id) || RacingBetsController_1.RacingBetsController.RacingBetsCloseSettleMenuRequest(this.YbC.Id), this.YbC = this.JbC, this.$r1 = this.ETc.GetNextLegMatchData(this.YbC.Id), this.zbC = !1, this.rt1 = this.YbC.GetLegMatchState(), this.fDc = this.YbC.GetRacingBetsMainViewActorShowType(this.rt1), await this.gDc(), this.Hqe(), this.hn1(), this.mDc = this.YbC.GetMainViewCameraHandleName(this.fDc), UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(this.mDc, !0, !0, "1001"), UiLayer_1.UiLayer.SetShowMaskLayer("RacingBetsMainView", !1), Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 78, "[SwitchBack] end", ["ShowLegId", this.YbC.Id], ["ShowLegState", this.rt1])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 78, "[SwitchBack] abort: not viewing prev")
    }
    ngp() {
        var t = this.ETc.GetEndOfMatchLegMatchData();
        t && ModelManager_1.ModelManager.RacingBetsModel.MarkBettingMainViewEntered(this.ETc.Id, t.Id)
    }
}
exports.RacingBetsMainView = RacingBetsMainView;
//# sourceMappingURL=RacingBetsMainView.js.map