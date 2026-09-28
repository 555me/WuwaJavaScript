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
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LocalStorageInitPlayerId, GamepadLogReportController.ztl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange, GamepadLogReportController.Etl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, GamepadLogReportController.W5v)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LocalStorageInitPlayerId, GamepadLogReportController.ztl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange, GamepadLogReportController.Etl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, GamepadLogReportController.W5v)
    }
    static OnClear()
    {
        return Info_1.Info.IsInGamepad() && GamepadLogReportController.Ijr && GamepadLogReportController.K5v(), GamepadLogReportController.Q5v();
        GamepadLogReportController.Ijr = !1;
        GamepadLogReportController.X5v = "";
        GamepadLogReportController.Hvi = 0;
        GamepadLogReportController.Y5v = new Map, !0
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
        GamepadLogReportController.X5v = "";
        GamepadLogReportController.Y5v = new Map, GamepadLogReportController.z5v(), Info_1.Info.IsInGamepad() && GamepadLogReportController.ril()
    }
    static ril()
    {
        var e = GamepadLogReportController.J5v();
        GamepadLogReportController.X5v = e;
        GamepadLogReportController.Hvi = TimeUtil_1.TimeUtil.GetServerTimeStamp(), GamepadLogReportController.Z5v(e).Count += 1, GamepadLogReportController.z5v(), GamepadLogReportController.e6v()
    }
    static Jtl()
    {
        GamepadLogReportController.K5v();
        GamepadLogReportController.X5v = "", GamepadLogReportController.Q5v()
    }
    static K5v()
    {
        var e;
        GamepadLogReportController.X5v && (e = TimeUtil_1.TimeUtil.GetServerTimeStamp(), GamepadLogReportController.Z5v(GamepadLogReportController.X5v).Time += e - GamepadLogReportController.Hvi; GamepadLogReportController.Hvi = e, GamepadLogReportController.z5v())
    }
    static e6v()
    {
        GamepadLogReportController.t6v || (GamepadLogReportController.t6v = TimerSystem_1.RealTimeTimerSystem.Forever(GamepadLogReportController.i6v, HEARTBEAT_INTERVAL, 1, void 0, "GamepadUsageHeartbeat"))
    }
    static Q5v()
    {
        GamepadLogReportController.t6v && (TimerSystem_1.RealTimeTimerSystem.Remove(GamepadLogReportController.t6v); GamepadLogReportController.t6v = void 0)
    }
    static Z5v(e)
    {
        let o = GamepadLogReportController.Y5v.get(e);
        return o || (o = {
            Count: 0,
            Time: 0
        }, GamepadLogReportController.Y5v.set(e, o)), o
    }
    static z5v()
    {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GamepadUsageRecord, GamepadLogReportController.Y5v), Log_1.Log.CheckInfo() && Log_1.Log.Info("LogReport", 110, "手柄埋点记录", ["UsageMap", GamepadLogReportController.Y5v])
    }
    static J5v()
    {
        var e = UE.KismetSystemLibrary.GetCurrentActiveGamepadName();
        return e && "None" !== e ? e : "Unknown"
    }
}
exports.GamepadLogReportController = GamepadLogReportController, (_a = GamepadLogReportController).Ijr = !1;
GamepadLogReportController.X5v = "";
GamepadLogReportController.Hvi = 0;
GamepadLogReportController.Y5v = new Map;
GamepadLogReportController.t6v = void 0;
GamepadLogReportController.Etl = (e, o) =>
{
    !GamepadLogReportController.Ijr || 2 !== e && 2 !== o || (2 === o ? GamepadLogReportController.ril() : 2 === e && GamepadLogReportController.Jtl())
};
GamepadLogReportController.W5v = (e, o) =>
{
    GamepadLogReportController.Ijr && 2 === InfoDefine_1.inputControllerMainTypeMap[e] && 2 === InfoDefine_1.inputControllerMainTypeMap[o] && (GamepadLogReportController.K5v(), GamepadLogReportController.ril())
};
GamepadLogReportController.ztl = () =>
{
    GamepadLogReportController.til(), GamepadLogReportController.iil()
};
GamepadLogReportController.i6v = () =>
{
    _a.K5v()
};
//# sourceMappingURL=GamepadLogReportController.js.map
