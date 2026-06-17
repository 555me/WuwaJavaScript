"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TimeOfDayController = void 0;
const ue_1 = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventCSharpBridge_1 = require("../../Common/Event/EventCSharpBridge"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController"),
    TimeOfDayDefine_1 = require("./TimeOfDayDefine"),
    TimeOfDayModel_1 = require("./TimeOfDayModel"),
    SENDTIMEGAP = 2e3;
class TimeOfDayController extends UiControllerBase_1.UiControllerBase {
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EnterGameSuccess, this.nTo), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.PauseGame, this.LZe), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.LoginSuccess, this.gSe), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.BeforeLoadMap, this.SYi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .WorldDone, this.FWe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .CsRequestSyncTsTimeModelParam, this.SLm), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.CsRequestAdjustTime, this.MLm), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.CsRequestSetTimeScale, this.ELm), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.CsRequestLockTimeRunStateClient, this.ILm), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.CsRequestLockTimeSyncLockStateClient, this.TLm), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CsRequestTimeCanOpenViewState, this.bLm), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CsRequestSyncServerGameTime, this.RLm)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EnterGameSuccess, this.nTo), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.PauseGame, this.LZe), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.LoginSuccess, this.gSe), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.BeforeLoadMap, this.SYi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .WorldDone, this.FWe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .CsRequestSyncTsTimeModelParam, this.SLm), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.CsRequestAdjustTime, this.MLm), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.CsRequestSetTimeScale, this.ELm), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.CsRequestLockTimeRunStateClient, this.ILm), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.CsRequestLockTimeSyncLockStateClient, this.TLm), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.CsRequestTimeCanOpenViewState, this.bLm), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.CsRequestSyncServerGameTime, this.RLm)
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(20510, TimeOfDayController.sTo), Net_1.Net.Register(20598, TimeOfDayController.aTo),
            Net_1.Net.Register(18985, TimeOfDayController.hTo), Net_1.Net.Register(15912, TimeOfDayController
                .Awa)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(20510), Net_1.Net.UnRegister(20598), Net_1.Net.UnRegister(18985), Net_1.Net
            .UnRegister(15912)
    }
    static OnTick(e) {
        !TimeOfDayController.lTo || !TimeOfDayController._To || TimeOfDayController.uTo || TimeOfDayController
            .cTo || ModelManager_1.ModelManager.TimeOfDayModel.TimeRunLockState || (this.mTo += e, this.dTo(this
                .mTo), this.mTo = 0)
    }
    static dTo(e) {
        var t = ModelManager_1.ModelManager.GameModeModel.IsMulti ? 1 : ModelManager_1.ModelManager
            .TimeOfDayModel.TimeScale,
            e = TimeOfDayModel_1.TodDayTime.ConvertFromRealTimeSecond(e / TimeOfDayDefine_1
                .TOD_MILLIONSECOND_PER_SECOND * t);
        e <= 0 || this.CTo(ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Second + e)
    }
    static gTo() {
        if (!Global_1.Global.BaseCharacter) return Log_1.Log.CheckInfo() && Log_1.Log.Info("TimeOfDay", 27,
            "时间找不到角色"), !1;
        if (ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && !ModelManager_1
            .ModelManager.RecallQuestModel.IsInRecallInstance()) return Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "TimeOfDay", 27, "时间在副本"), !1;
        if (ModelManager_1.ModelManager.GameModeModel.IsMulti) return Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "TimeOfDay", 27, "时间在联机"), !1;
        for (const e of ConfigManager_1.ConfigManager.TimeOfDayConfig.GetBanGamePlayTags())
            if (e && Global_1.Global.BaseCharacter.CharacterActorComponent?.Entity?.GetComponent(221)
                ?.HasTag(e.TagId)) return Log_1.Log.CheckInfo() && Log_1.Log.Info("TimeOfDay", 27, "时间在BanTag"),
                !1;
        return !ModelManager_1.ModelManager.TimeOfDayModel.TimeRunLockState || (Log_1.Log.CheckInfo() && Log_1
            .Log.Info("TimeOfDay", 26, "时间被锁定"), !1)
    }
    static CTo(e, t = !0) {
        let i = e;
        for (; i > TimeOfDayDefine_1.TOD_SECOND_PER_DAY;) i -= TimeOfDayDefine_1.TOD_SECOND_PER_DAY;
        ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Second = i, this.SyncGlobalGameTime(i), this.fTo(i),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TodTimeChange), t && !ModelManager_1
            .ModelManager.TimeOfDayModel.TimeSynLockState && this.pTo(e)
    }
    static pTo(e) {
        let t = e;
        t > TimeOfDayDefine_1.TOD_SECOND_PER_DAY && (t = 0);
        var i = ModelManager_1.ModelManager.TimeOfDayModel.GameTime.DayState,
            i = (this.vTo !== i && (this.vTo = i, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .DayStateChange)), Time_1.Time.Now - this.MTo),
            i = ((i > SENDTIMEGAP && t - this.ETo > TimeOfDayDefine_1.TOD_SECOND_PER_MINUTE || this.ETo > t) &&
                this.SyncServerGameTime(t), Math.floor(e / TimeOfDayDefine_1.TOD_SECOND_PER_HOUR));
        i < this.STo && (e = Math.floor((e - i * TimeOfDayDefine_1.TOD_SECOND_PER_HOUR) / TimeOfDayDefine_1
                .TOD_MINUTE_PER_HOUR), this.yTo(1, i, e, Protocol_1.Aki.Protocol.C4s.Proto_TimeFlowAuto)), this
            .RecordLastHour(i)
    }
    static SyncServerGameTime(e) {
        var t, i;
        !GlobalData_1.GlobalData.World || ModelManager_1.ModelManager.GameModeModel.IsMulti && !ModelManager_1
            .ModelManager.CreatureModel.IsMyWorld() || (t = Math.floor(e / TimeOfDayDefine_1
                .TOD_SECOND_PER_HOUR), i = Math.floor((e - t * TimeOfDayDefine_1.TOD_SECOND_PER_HOUR) /
                TimeOfDayDefine_1.TOD_MINUTE_PER_HOUR), this.yTo(0, t, i, Protocol_1.Aki.Protocol.C4s
                .Proto_TimeFlowAuto), this.ETo = e, this.MTo = Time_1.Time.Now)
    }
    static SyncGlobalGameTime(e) {
        !this.IsSyncToEngine || GlobalData_1.GlobalData.World && !ModelManager_1.ModelManager.LoginModel
            .HasLoginPromise() && ue_1.KuroRenderingRuntimeBPPluginBPLibrary.SetGlobalGITime(GlobalData_1
                .GlobalData.World, TimeOfDayModel_1.TodDayTime.ConvertToHour(e))
    }
    static fTo(e) {
        var t;
        GlobalData_1.GlobalData.World && ((t = TimeOfDayController.ITo - e) > TimeOfDayController.TTo || t < -
            TimeOfDayController.TTo) && (AudioSystem_1.AudioSystem.SetRtpcValue("time", TimeOfDayModel_1
            .TodDayTime.ConvertToHour(e)), AudioSystem_1.AudioSystem.SetRtpcValue("time_local",
            TimeUtil_1.TimeUtil.GetHoursFloat()), TimeOfDayController.ITo = e)
    }
    static ChangeTimeScale(e) {
        ModelManager_1.ModelManager.TimeOfDayModel.SetTimeScale(e)
    }
    static PauseTime() {
        ModelManager_1.ModelManager.TimeOfDayModel.SetTimeScale(0)
    }
    static ResumeTimeScale(e = !0) {
        ModelManager_1.ModelManager.TimeOfDayModel.SetTimeScale(e ? 1 : ModelManager_1.ModelManager
            .TimeOfDayModel.OldTimeScale)
    }
    static ForcePauseTime() {
        TimeOfDayController.PauseTime(), ModelManager_1.ModelManager.TimeOfDayModel.FreezeTimeScale = !0
    }
    static ForceResumeTime() {
        ModelManager_1.ModelManager.TimeOfDayModel.FreezeTimeScale = !1, TimeOfDayController.ResumeTimeScale()
    }
    static OnAddOpenViewCheckFunction() {
        UiManager_1.UiManager.AddOpenViewCheckFunction("TimeOfDaySecondView", TimeOfDayController.CanOpenView,
            "TimeOfDayController.CanOpenView")
    }
    static OnRemoveOpenViewCheckFunction() {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("TimeOfDaySecondView", TimeOfDayController
            .CanOpenView)
    }
    static SyncSceneTime(t, i, a, n = !1) {
        if (ModelManager_1.ModelManager.TimeOfDayModel.SetPassSceneTime(ModelManager_1.ModelManager
                .TimeOfDayModel.GameTime.Second), void 0 !== t && void 0 !== i) {
            t = t * TimeOfDayDefine_1.TOD_SECOND_PER_MINUTE * TimeOfDayDefine_1.TOD_MINUTE_PER_HOUR +
                TimeOfDayModel_1.TodDayTime.ConvertFromMinute(i);
            let e = 0;
            ModelManager_1.ModelManager.GameModeModel.IsMulti && (e = TimeOfDayModel_1.TodDayTime
                .ConvertFromRealTimeSecond(Number(MathUtils_1.MathUtils.LongToBigInt(a) / BigInt(
                        TimeOfDayDefine_1.TOD_MILLIONSECOND_PER_SECOND)) * ModelManager_1.ModelManager
                    .TimeOfDayModel.TimeScale)), TimeOfDayController.lTo = !0;
            const r = t + e;
            n ? UiManager_1.UiManager.ResetToBattleView(e => {
                e ? (e = {
                    SetTime: r
                }, UiManager_1.UiManager.OpenView("TimeOfDaySecondView", e, e => {
                    e || this.CTo(r, !1)
                })) : this.CTo(r, !1)
            }) : this.CTo(r, !1), Log_1.Log.CheckInfo() && Log_1.Log.Info("TimeOfDay", 26, "服务器同步Tod时间", [
                "second", r
            ], ["showUi", n])
        }
    }
    static AdjustTime(e, t, i = 0) {
        var a, n;
        EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsRequestAdjustTime, e, t, i), !
            GlobalData_1.GlobalData.World || ModelManager_1.ModelManager.GameModeModel.IsMulti && !
            ModelManager_1.ModelManager.CreatureModel.IsMyWorld() || (ModelManager_1.ModelManager.TimeOfDayModel
                .CacheTimeRecords(), a = Math.floor(e / TimeOfDayDefine_1.TOD_SECOND_PER_HOUR), n = Math.floor((
                    e - a * TimeOfDayDefine_1.TOD_SECOND_PER_HOUR) / TimeOfDayDefine_1.TOD_MINUTE_PER_HOUR),
                this.yTo(i, a, n, t), this.CTo(e, !1), this.ETo = e, this.RecordLastHour(a), EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.AdjustTime))
    }
    static yTo(e, t, i, a) {
        var n;
        !GlobalData_1.GlobalData.World || ModelManager_1.ModelManager.GameModeModel.IsMulti && !ModelManager_1
            .ModelManager.CreatureModel.IsMyWorld() || ((n = Protocol_1.Aki.Protocol.Qcs.create())
                .rjn = t, n.ojn = i, n.x9n = a, n.njn = e, Net_1.Net.Call(15890, n, e => {
                    e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25511) : (ModelManager_1
                            .ModelManager.TimeOfDayModel.SetCurrentDay(e.aDs), EventCSharpBridge_1
                            .EventCSharpBridge.Emit(EventDefine_1.EEventName
                                .TsResponseSyncServerGameTime, e.aDs)))
                }))
    }
    static CheckInMinuteSpan(e, t) {
        e = [e, t], t = ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Minute;
        return TimeOfDayModel_1.TodDayTime.CheckInMinuteSpan(t, e)
    }
    static AdjustTimeByMinute(e, t) {
        this.AdjustTime(TimeOfDayModel_1.TodDayTime.ConvertFromMinute(e), t)
    }
    static SetUiAnimFlag(e) {
        TimeOfDayController.cTo = e
    }
    static RecordLastHour(e) {
        this.STo !== e && (this.STo = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CrossHour))
    }
    static OnClear() {
        return !0
    }
}
exports.TimeOfDayController = TimeOfDayController, (_a = TimeOfDayController)
    .IsSyncToEngine = !0, TimeOfDayController.mTo = 0, TimeOfDayController.vTo = 4, TimeOfDayController.ITo = 0,
    TimeOfDayController.ETo = 0, TimeOfDayController.MTo = 0, TimeOfDayController.STo = 0, TimeOfDayController._To = !1,
    TimeOfDayController.uTo = !1, TimeOfDayController.cTo = !1, TimeOfDayController.lTo = !1, TimeOfDayController.TTo =
    .1 * TimeOfDayDefine_1.TOD_SECOND_PER_HOUR, TimeOfDayController.nTo = () => {
        TimeOfDayController._To = !0, EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName
            .TsOnTimeEnterGame)
    }, TimeOfDayController.SYi = () => {
        TimeOfDayController.uTo = !0, EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName
            .TsOnTimeBeforeLoadMap)
    }, TimeOfDayController.FWe = () => {
        TimeOfDayController.uTo = !1, TimeOfDayController.SyncGlobalGameTime(ModelManager_1.ModelManager.TimeOfDayModel
            .GameTime.Second), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName
            .TsOnTimeWorldDone)
    }, TimeOfDayController.LZe = e => {
        1 === e ? TimeOfDayController.PauseTime() : 0 === e && TimeOfDayController.ResumeTimeScale()
    }, TimeOfDayController.gSe = e => {
        ModelManager_1.ModelManager.TimeOfDayModel.PlayerAccount = e
    }, TimeOfDayController.CanOpenView = e => ModelManager_1.ModelManager.WeatherModel.CanSwitchWeather() ? !!_a
.gTo() || (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("TimeOfDayCantOpenView"), !1) : (Log_1.Log
        .CheckInfo() && Log_1.Log.Info("Weather", 90, "天气切换中途禁止切换时间"), ControllerHolder_1.ControllerHolder
        .ConfirmBoxController.ShowConfirmBoxNew(new ConfirmBoxDefine_1.ConfirmBoxDataNew(428)), !1), TimeOfDayController
    .sTo = e => {
        ModelManager_1.ModelManager.TimeOfDayModel.SetCurrentDay(e.aDs)
    }, TimeOfDayController.aTo = e => {
        var t = e.ARs;
        TimeOfDayController.SyncSceneTime(t.rjn, t.ojn, t.FRs, e.lZ_)
    }, TimeOfDayController.hTo = e => {
        e.Y5n ? (ModelManager_1.ModelManager.TimeOfDayModel.TimeRunLockStateServer = !0, ModelManager_1.ModelManager
            .TimeOfDayModel.TimeRunLockStateServer = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("TimeOfDay", 26,
                "[TimeRunLockState] 服务器通知锁定时间")) : (ModelManager_1.ModelManager.TimeOfDayModel
            .TimeRunLockStateServer = !1, ModelManager_1.ModelManager.TimeOfDayModel.TimeRunLockStateServer = !1,
            Log_1.Log.CheckInfo() && Log_1.Log.Info("TimeOfDay", 26, "[TimeRunLockState] 服务器通知解锁时间"));
        var t = MathUtils_1.MathUtils.LongToNumber(e.rjn),
            e = MathUtils_1.MathUtils.LongToNumber(e.ojn); - 1 !== t && -1 !== e && (t = TimeOfDayModel_1.TodDayTime
            .ConvertFromHourMinute(t, e), _a.CTo(t, !1))
    }, TimeOfDayController.Awa = e => {
        1 === e.S0a ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("TimeOfDay", 37, "[TimeResetNotify] 收到服务器4点跨天通知,触发跨天事件"),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CrossDay)) : 4 === e.S0a && (Log_1.Log
            .CheckInfo() && Log_1.Log.Info("TimeOfDay", 37, "[TimeResetNotify] 收到服务器0点跨天通知,触发跨天事件"), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.CrossDayZone))
    }, TimeOfDayController.SLm = () => {
        var e = ModelManager_1.ModelManager.TimeOfDayModel.FreezeTimeScale,
            t = ModelManager_1.ModelManager.TimeOfDayModel.TimeRunLockStateClient,
            i = ModelManager_1.ModelManager.TimeOfDayModel.TimeRunLockStateServer,
            a = ModelManager_1.ModelManager.TimeOfDayModel.TimeSyncLockStateClient,
            n = ModelManager_1.ModelManager.TimeOfDayModel.TimeSyncLockStateServer;
        EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsResponseSyncToCsTimeModelParam, e, t, i,
            a, n)
    }, TimeOfDayController.MLm = (e, t, i) => {
        _a.AdjustTime(e, t, i)
    }, TimeOfDayController.ELm = e => {
        ModelManager_1.ModelManager.TimeOfDayModel.SetTimeScale(e, !1)
    }, TimeOfDayController.ILm = e => {
        ModelManager_1.ModelManager.TimeOfDayModel.SetTimeRunLockStateClient(e, !1)
    }, TimeOfDayController.TLm = e => {
        ModelManager_1.ModelManager.TimeOfDayModel.SetTimeSyncLockStateClient(e, !1)
    }, TimeOfDayController.bLm = () => {
        var e = _a.gTo();
        EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsResponseTimeCanOpenViewState, e)
    }, TimeOfDayController.RLm = (e, t, i, a) => {
        _a.RecordLastHour(t), _a.yTo(e, t, i, a)
    };
//# sourceMappingURL=TimeOfDayController.js.map
