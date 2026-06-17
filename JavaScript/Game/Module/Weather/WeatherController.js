"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeatherController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    Macro_1 = require("../../../Core/Preprocessor/Macro"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../GlobalData"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    CHANGE_WEATHER_SMOOTH_TIME = 10,
    CHANGE_WEATHER_SMOOTH_TIME_QUICK = 1,
    CHECKGAP = 300;
class WeatherController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.OnAddEvents(), this.OnRegisterNetEvent(), this.P3e(), !0
    }
    static OnClear() {
        return this.OnRemoveEvents(), this.OnUnRegisterNetEvent(), this.jko(), this.R6t(), !0
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EnterGameSuccess, WeatherController.nTo),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BeforeLoadMap, WeatherController.SYi),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, WeatherController.nye),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, WeatherController
                .FWe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportComplete, this.Ilt),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate, WeatherController.RQe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenSet, WeatherController.XPf)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EnterGameSuccess, WeatherController.nTo),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BeforeLoadMap, WeatherController.SYi),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, WeatherController.nye),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading,
                WeatherController.FWe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .TeleportComplete, this.Ilt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnFunctionOpenUpdate, WeatherController.RQe), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnFunctionOpenSet, WeatherController.XPf)
    }
    static P3e() {
        WeatherController.Wko = TimerSystem_1.TimerSystem.Forever(WeatherController.Kko, CHECKGAP)
    }
    static R6t() {
        void 0 !== WeatherController.Wko && (TimerSystem_1.TimerSystem.Remove(WeatherController.Wko),
            WeatherController.Wko = void 0)
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(27691, WeatherController.Qko), Net_1.Net.Register(15238, e => {
            WeatherController.YPf(e.Ruf)
        })
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(27691), Net_1.Net.UnRegister(15238)
    }
    static jko() {
        ModelManager_1.ModelManager.WeatherModel.GetWorldWeatherActor()
            .Destroy()
    }
    static RequestChangeWeather(e, t) {
        var r = new Protocol_1.Aki.Protocol.Ods;
        r.pjn = e, void 0 !== t && (r.x9n = t), Net_1.Net.Call(27563, r, e => {
            void 0 !== e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && (t === Protocol_1.Aki.Protocol
                .uZ0.Proto_ClientSkill ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 102,
                    "AN[切换天气] 触发切换天气失败", ["ErrorCode", e.Q4n]) : ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27735))
        })
    }
    static ChangeCurrentWeather(e, t) {
        ModelManager_1.ModelManager.WeatherModel.CurrentWeatherId !== e && (ModelManager_1.ModelManager
            .WeatherModel.SetCurrentWeatherId(e), ModelManager_1.ModelManager.WeatherModel
            .GetWorldWeatherActor()
            .ChangeWeather(e, t)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeatherChange)
    }
    static TestChangeWeather(e) {
        ModelManager_1.ModelManager.WeatherModel.SetCurrentWeatherId(e), ModelManager_1.ModelManager
            .WeatherModel.GetWorldWeatherActor()
            .ChangeWeather(e, CHANGE_WEATHER_SMOOTH_TIME)
    }
    static StopWeather() {
        ModelManager_1.ModelManager.WeatherModel.GetWorldWeatherActor()
            .Destroy()
    }
    static BanWeather() {
        ModelManager_1.ModelManager.WeatherModel.GetWorldWeatherActor()
            .BanWeather()
    }
    static TryOpenWeatherCentralMainView(t) {
        ControllerHolder_1.ControllerHolder.TimeOfDayController.CanOpenView("TimeOfDayView") &&
            ControllerHolder_1.ControllerHolder.WeatherController.RequestWeatherControlInfoAsync()
            .then(e => {
                e && UiManager_1.UiManager.OpenView("WeatherCentralMainView", t)
            })
    }
    static async RequestWeatherControlInfoAsync() {
        var e, t = new Protocol_1.Aki.Protocol.Euf,
            t = await Net_1.Net.CallAsync(26951, t);
        return !(void 0 === t || (t.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_WeatherCtlAreaDateLocked ? (
                ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "WeatherControl_DateOccupied"), 1) : t.Q4n === Protocol_1.Aki.Protocol.Q4n
            .Proto_WeatherCtlAreaWeatherLocked ? (e = MathUtils_1.MathUtils.LongToBigInt(t.w5n), e =
                ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(e), e = ModelManager_1
                .ModelManager.QuestNewModel.GetQuest(e.TreeConfigId), e = MultiTextLang_1
                .configMultiTextLang.GetLocalTextNew(e.Name), ControllerHolder_1.ControllerHolder
                .ScrollingTipsController.ShowTipsByTextId("WeatherControl_Occupied", e), 1) : t.Q4n !==
            Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController
                .OpenErrorCodeTipView(t.Q4n, 28804, void 0, !0, !1), 1) : (ModelManager_1.ModelManager
                .WeatherModel?.SetUnlockedWeatherSwitchConfigIdList(t.Tuf), 0)))
    }
    static async RequestWeatherControlInfoWithoutCheckAsync() {
        var e = new Protocol_1.Aki.Protocol.FHf,
            e = await Net_1.Net.CallAsync(20383, e);
        return void 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("Weather", 90, "天气控制器请求初始数据失败！！！"), !
            1) : (ModelManager_1.ModelManager.WeatherModel?.SetUnlockedWeatherSwitchConfigIdList(e.Tuf), !0)
    }
    static async RequestSwitchWeather(e) {
        var t = new Protocol_1.Aki.Protocol.Suf,
            t = (t.Ruf = e, await Net_1.Net.CallAsync(21668, t));
        t && (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 20219) : (t = ConfigManager_1.ConfigManager
                .WeatherModuleConfig.GetWeatherSwitchConfig(e), e = MultiTextLang_1.configMultiTextLang
                .GetLocalTextNew(t.Name), ControllerHolder_1.ControllerHolder.ScrollingTipsController
                .ShowTipsByTextId("WeatherControl_SuccessTips", e)))
    }
    static rMp() {
        UiManager_1.UiManager.OpenView("WeatherUnlockTips")
    }
}
exports.WeatherController = WeatherController, (_a = WeatherController)
    .Wko = void 0, WeatherController.Kko = () => {
        ModelManager_1.ModelManager.WeatherModel.GetWorldWeatherActor()
            .SetActorState(!GlobalData_1.GlobalData.IsUiSceneOpen)
    }, WeatherController.nTo = () => {}, WeatherController.SYi = () => {
        ModelManager_1.ModelManager.WeatherModel.GetWorldWeatherActor()
            .Destroy()
    }, WeatherController.nye = () => {
        _a.Xko()
    }, WeatherController.Ilt = () => {
        _a.Xko()
    }, WeatherController.Xko = () => {
        ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || 0 === ModelManager_1.ModelManager
            .WeatherModel.CurrentWeatherId || ModelManager_1.ModelManager.WeatherModel.GetWorldWeatherActor()
            .ChangeWeather(ModelManager_1.ModelManager.WeatherModel.CurrentWeatherId, 0)
    }, WeatherController.Qko = e => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Weather", 27, "OnWeatherNotify", ["WeatherNotify", e]), e.kDs ?
            WeatherController.ChangeCurrentWeather(e.pjn, CHANGE_WEATHER_SMOOTH_TIME_QUICK) : WeatherController
            .ChangeCurrentWeather(e.pjn, CHANGE_WEATHER_SMOOTH_TIME)
    }, WeatherController.RQe = (e, t) => {
        t && 10133 === e && (_a.rMp(), ControllerHolder_1.ControllerHolder.WeatherController
            .RequestWeatherControlInfoWithoutCheckAsync(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnWeatherCentralRedDotUpdate))
    }, WeatherController.XPf = (e, t) => {
        t && 10133 === e && (ControllerHolder_1.ControllerHolder.WeatherController
            .RequestWeatherControlInfoWithoutCheckAsync(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnWeatherCentralRedDotUpdate))
    }, WeatherController.YPf = e => {
        ModelManager_1.ModelManager.WeatherModel.AddUnlockedWeatherSwitchConfigId(e)
    }, WeatherController.FWe = () => {
        var e = ModelManager_1.ModelManager.WeatherModel.TargetWeatherSwitchConfigId;
        void 0 !== e && _a.TryOpenWeatherCentralMainView(e)
    };
//# sourceMappingURL=WeatherController.js.map
