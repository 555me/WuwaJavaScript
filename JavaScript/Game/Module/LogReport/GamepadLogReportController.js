"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GamepadLogReportController = void 0;
const UE = require("ue");
Info_1 = require("../../../Core/Common/Info");
InfoDefine_1 = require("../../../Core/Common/InfoDefine");
Log_1 = require("../../../Core/Common/Log");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
TimeUtil_1 = require("../../Common/TimeUtil");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
LogReportDefine_1 = require("./LogReportDefine");
HEARTBEAT_INTERVAL = 6e4;
class GamepadLogReportController extends UiControllerBase_1.UiControllerBase
{
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LocalStorageInitPlayerId, GamepadLogReportController.ztl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange, GamepadLogReportController.Etl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, GamepadLogReportController.IEv)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LocalStorageInitPlayerId, GamepadLogReportController.ztl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange, GamepadLogReportController.Etl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, GamepadLogReportController.IEv)
    }
    static OnClear()
    {
        return Info_1.Info.IsInGamepad() && GamepadLogReportController.Ijr && GamepadLogReportController.TEv(), GamepadLogReportController.REv();
        GamepadLogReportController.Ijr = !1;
        GamepadLogReportController.LEv = "";
        GamepadLogReportController.Hvi = 0;
        GamepadLogReportController.wEv = new Map, !0
    }
    static til()
    {
        var e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GamepadUsageRecord);
        e && e.forEach((e, o) =>
        {
            var r;
            e.Count <= 0 && e.Time <= 0 || ((r = new LogReportDefine_1.GamepadActiveEvent).i_gamepad_count = e.Count; r.i_gamepad_time = Math.floor(e.Time * TimeUtil_1.TimeUtil.Millisecond); r.s_suit_name = o, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(r))
        })
    }
    static iil()
    {
        GamepadLogReportController.Ijr = !0;
        GamepadLogReportController.LEv = "";
        GamepadLogReportController.wEv = new Map, GamepadLogReportController.bEv(), Info_1.Info.IsInGamepad() && GamepadLogReportController.ril()
    }
    static ril()
    {
        var e = GamepadLogReportController.PEv();
        GamepadLogReportController.LEv = e;
        GamepadLogReportController.Hvi = TimeUtil_1.TimeUtil.GetServerTimeStamp(), GamepadLogReportController.AEv(e).Count += 1, GamepadLogReportController.bEv(), GamepadLogReportController.UEv()
    }
    static Jtl()
    {
        GamepadLogReportController.TEv();
        GamepadLogReportController.LEv = "", GamepadLogReportController.REv()
    }
    static TEv()
    {
        var e;
        GamepadLogReportController.LEv && (e = TimeUtil_1.TimeUtil.GetServerTimeStamp(), GamepadLogReportController.AEv(GamepadLogReportController.LEv).Time += e - GamepadLogReportController.Hvi; GamepadLogReportController.Hvi = e, GamepadLogReportController.bEv())
    }
    static UEv()
    {
        GamepadLogReportController.DEv || (GamepadLogReportController.DEv = TimerSystem_1.RealTimeTimerSystem.Forever(GamepadLogReportController.xEv, HEARTBEAT_INTERVAL, 1, void 0, "GamepadUsageHeartbeat"))
    }
    static REv()
    {
        GamepadLogReportController.DEv && (TimerSystem_1.RealTimeTimerSystem.Remove(GamepadLogReportController.DEv); GamepadLogReportController.DEv = void 0)
    }
    static AEv(e)
    {
        let o = GamepadLogReportController.wEv.get(e);
        return o || (o = {
            Count: 0,
            Time: 0
        }, GamepadLogReportController.wEv.set(e, o)), o
    }
    static bEv()
    {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GamepadUsageRecord, GamepadLogReportController.wEv), Log_1.Log.CheckInfo() && Log_1.Log.Info("LogReport", 108, "手柄埋点记录", ["UsageMap", GamepadLogReportController.wEv])
    }
    static PEv()
    {
        var e = UE.KismetSystemLibrary.GetCurrentActiveGamepadName();
        return e && "None" !== e ? e : "Unknown"
    }
}
exports.GamepadLogReportController = GamepadLogReportController, (_a = GamepadLogReportController).Ijr = !1;
GamepadLogReportController.LEv = "";
GamepadLogReportController.Hvi = 0;
GamepadLogReportController.wEv = new Map;
GamepadLogReportController.DEv = void 0;
GamepadLogReportController.Etl = (e, o) =>
{
    !GamepadLogReportController.Ijr || 2 !== e && 2 !== o || (2 === o ? GamepadLogReportController.ril() : 2 === e && GamepadLogReportController.Jtl())
};
GamepadLogReportController.IEv = (e, o) =>
{
    GamepadLogReportController.Ijr && 2 === InfoDefine_1.inputControllerMainTypeMap[e] && 2 === InfoDefine_1.inputControllerMainTypeMap[o] && (GamepadLogReportController.TEv(), GamepadLogReportController.ril())
};
GamepadLogReportController.ztl = () =>
{
    GamepadLogReportController.til(), GamepadLogReportController.iil()
};
GamepadLogReportController.xEv = () =>
{
    _a.TEv()
};
//# sourceMappingURL=GamepadLogReportController.js.map
