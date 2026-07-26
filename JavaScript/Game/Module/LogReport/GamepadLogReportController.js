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
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LocalStorageInitPlayerId, GamepadLogReportController.ztl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange, GamepadLogReportController.Etl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, GamepadLogReportController.eBv)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LocalStorageInitPlayerId, GamepadLogReportController.ztl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange, GamepadLogReportController.Etl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, GamepadLogReportController.eBv)
    }
    static OnClear()
    {
        return Info_1.Info.IsInGamepad() && GamepadLogReportController.Ijr && GamepadLogReportController.tBv(), GamepadLogReportController.iBv();
        GamepadLogReportController.Ijr = !1;
        GamepadLogReportController.rBv = "";
        GamepadLogReportController.Hvi = 0;
        GamepadLogReportController.oBv = new Map, !0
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
        GamepadLogReportController.rBv = "";
        GamepadLogReportController.oBv = new Map, GamepadLogReportController.nBv(), Info_1.Info.IsInGamepad() && GamepadLogReportController.ril()
    }
    static ril()
    {
        var e = GamepadLogReportController.sBv();
        GamepadLogReportController.rBv = e;
        GamepadLogReportController.Hvi = TimeUtil_1.TimeUtil.GetServerTimeStamp(), GamepadLogReportController.aBv(e).Count += 1, GamepadLogReportController.nBv(), GamepadLogReportController.hBv()
    }
    static Jtl()
    {
        GamepadLogReportController.tBv();
        GamepadLogReportController.rBv = "", GamepadLogReportController.iBv()
    }
    static tBv()
    {
        var e;
        GamepadLogReportController.rBv && (e = TimeUtil_1.TimeUtil.GetServerTimeStamp(), GamepadLogReportController.aBv(GamepadLogReportController.rBv).Time += e - GamepadLogReportController.Hvi; GamepadLogReportController.Hvi = e, GamepadLogReportController.nBv())
    }
    static hBv()
    {
        GamepadLogReportController.lBv || (GamepadLogReportController.lBv = TimerSystem_1.RealTimeTimerSystem.Forever(GamepadLogReportController._Bv, HEARTBEAT_INTERVAL, 1, void 0, "GamepadUsageHeartbeat"))
    }
    static iBv()
    {
        GamepadLogReportController.lBv && (TimerSystem_1.RealTimeTimerSystem.Remove(GamepadLogReportController.lBv); GamepadLogReportController.lBv = void 0)
    }
    static aBv(e)
    {
        let o = GamepadLogReportController.oBv.get(e);
        return o || (o = {
            Count: 0,
            Time: 0
        }, GamepadLogReportController.oBv.set(e, o)), o
    }
    static nBv()
    {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GamepadUsageRecord, GamepadLogReportController.oBv), Log_1.Log.CheckInfo() && Log_1.Log.Info("LogReport", 109, "手柄埋点记录", ["UsageMap", GamepadLogReportController.oBv])
    }
    static sBv()
    {
        var e = UE.KismetSystemLibrary.GetCurrentActiveGamepadName();
        return e && "None" !== e ? e : "Unknown"
    }
}
exports.GamepadLogReportController = GamepadLogReportController, (_a = GamepadLogReportController).Ijr = !1;
GamepadLogReportController.rBv = "";
GamepadLogReportController.Hvi = 0;
GamepadLogReportController.oBv = new Map;
GamepadLogReportController.lBv = void 0;
GamepadLogReportController.Etl = (e, o) =>
{
    !GamepadLogReportController.Ijr || 2 !== e && 2 !== o || (2 === o ? GamepadLogReportController.ril() : 2 === e && GamepadLogReportController.Jtl())
};
GamepadLogReportController.eBv = (e, o) =>
{
    GamepadLogReportController.Ijr && 2 === InfoDefine_1.inputControllerMainTypeMap[e] && 2 === InfoDefine_1.inputControllerMainTypeMap[o] && (GamepadLogReportController.tBv(), GamepadLogReportController.ril())
};
GamepadLogReportController.ztl = () =>
{
    GamepadLogReportController.til(), GamepadLogReportController.iil()
};
GamepadLogReportController._Bv = () =>
{
    _a.tBv()
};
//# sourceMappingURL=GamepadLogReportController.js.map
