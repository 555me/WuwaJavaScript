"use strict";
var __decorate = this && this.__decorate || function (o, t, e, r)
{
    var a;
    c = arguments.length;
    i = c < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, e) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(o, t, e, r);
    else
        for (var n = o.length - 1; 0 <= n; n--)(a = o[n]) && (i = (c < 3 ? a(i) : 3 < c ? a(t, e, i) : a(t, e)) || i);
    return 3 < c && i && Object.defineProperty(t, e, i), i
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CombatLog = void 0;
const UE = require("ue");
Info_1 = require("../../Core/Common/Info");
Log_1 = require("../../Core/Common/Log");
Protocol_1 = require("../../Core/Define/Net/Protocol");
Macro_1 = require("../../Core/Preprocessor/Macro");
GlobalData_1 = require("../GlobalData");
class CombatLog
{
    static A5(o, t, e, r, a, c)
    {
        let i = 0;
        n = "";
        s = "";
        "number" == typeof e ? i = e : ((_ = e?.GetComponent(0)) && (i = _.GetCreatureDataId(); n = Protocol_1.Aki.Protocol.kks[_.GetEntityType()]), (_ = e?.GetComponent(3))?.Actor?.IsValid() && (s = _.Actor.GetName()));
        var _;
        l = `[${t}][EntityId:${i}:${n}:${s}] ` + r;
        switch (o)
        {
            case 0:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("CombatInfo", 14, l, ...a);
                break;
            case 1:
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("CombatInfo", 14, l, ...a);
                break;
            case 2:
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("CombatInfo", 14, l, ...a);
                break;
            case 3:
                c ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("CombatInfo", 14, l, c, ...a) : Log_1.Log.CheckError() && Log_1.Log.Error("CombatInfo", 14, l, ...a)
        }
    }
    static Info(o, t, e, ...r)
    {
        this.A5(0, o, t, e, r)
    }
    static Debug(o, t, e, ...r)
    {
        Info_1.Info.IsBuildDevelopmentOrDebug && this.A5(1, o, t, e, r)
    }
    static DebugEx(o, t, e, ...r)
    {
        this.DebugCombatInfo.has(o) && this.A5(1, o, t, e, r)
    }
    static Warn(o, t, e, ...r)
    {
        this.A5(2, o, t, e, r)
    }
    static Error(o, t, e, ...r)
    {
        this.PrintOnScreen(e + r.map(o => "[" + o.join(":") + "]").join(""), new UE.LinearColor(1, 0, 0, 1));
        this.A5(3, o, t, e, r)
    }
    static PrintOnScreen(o, t)
    {
        var e;
        UE.KuroStaticLibrary.IsEditor(GlobalData_1.GlobalData.World) && ((e = GlobalData_1.GlobalData.World.GetWorld()) ? UE.KismetSystemLibrary.PrintString(e, o, !0, !1, t, 10) : Log_1.Log.CheckError() && Log_1.Log.Error("CombatInfo", 20, "PrintOnScreen world is null"))
    }
    static ErrorWithStack(o, t, e, r, ...a)
    {
        r instanceof Error ? this.A5(3, o, t, e, a, r) : this.A5(3, o, t, e, [...a, ["error", r]])
    }
}
CombatLog.DebugCombatInfo = new Set, __decorate([Macro_1.MethodPruner], CombatLog, "Debug", null), __decorate([Macro_1.MethodPruner], CombatLog, "DebugEx", null), __decorate([Macro_1.MethodPruner], CombatLog, "PrintOnScreen", null);
exports.CombatLog = CombatLog;
//# sourceMappingURL=CombatLog.js.map
