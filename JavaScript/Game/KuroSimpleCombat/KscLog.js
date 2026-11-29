"use strict";
var __decorate = this && this.__decorate || function (o, e, t, r)
{
    var a;
    c = arguments.length;
    s = c < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, t) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(o, e, t, r);
    else
        for (var n = o.length - 1; 0 <= n; n--)(a = o[n]) && (s = (c < 3 ? a(s) : 3 < c ? a(e, t, s) : a(e, t)) || s);
    return 3 < c && s && Object.defineProperty(e, t, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KscLog = void 0;
const UE = require("ue");
Info_1 = require("../../Core/Common/Info");
Log_1 = require("../../Core/Common/Log");
Macro_1 = require("../../Core/Preprocessor/Macro");
GlobalData_1 = require("../GlobalData");
class KscLog
{
    static A5(o, e, t, r, a, c)
    {
        var s = `[KSC][${t}][Object:${r?.GetName()}] ` + a;
        switch (o)
        {
            case 1:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("CombatInfo", e, s, ...c);
                break;
            case 0:
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("CombatInfo", e, s, ...c);
                break;
            case 2:
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("CombatInfo", e, s, ...c);
                break;
            case 3:
                Log_1.Log.CheckError() && Log_1.Log.Error("CombatInfo", e, s, ...c);
                this.PrintOnScreen(s, ...c)
        }
    }
    static Debug(o, e, t, r, ...a)
    {
        Info_1.Info.IsBuildDevelopmentOrDebug && this.A5(0, e, o, t, r, a)
    }
    static Info(o, e, t, r, ...a)
    {
        this.A5(1, e, o, t, r, a)
    }
    static Warn(o, e, t, r, ...a)
    {
        this.A5(2, e, o, t, r, a)
    }
    static Error(o, e, t, r, ...a)
    {
        this.A5(3, e, o, t, r, a)
    }
    static PrintOnScreen(o, ...e)
    {
        if (UE.KuroStaticLibrary.IsEditor(GlobalData_1.GlobalData.World))
        {
            var t = GlobalData_1.GlobalData.World.GetWorld();
            if (t)
            {
                var r = [o];
                for (const a of e) r.push("["), r.push(a.join(":")), r.push("]");
                UE.KismetSystemLibrary.PrintString(t, r.join(""), !0, !1, new UE.LinearColor(1, 0, 0, 1), 10)
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("CombatInfo", 17, "PrintOnScreen world is null")
        }
    }
}
KscLog.DebugCombatInfo = new Set, __decorate([Macro_1.MethodPruner], KscLog, "Debug", null), __decorate([Macro_1.MethodPruner], KscLog, "PrintOnScreen", null);
exports.KscLog = KscLog;
//# sourceMappingURL=KscLog.js.map
