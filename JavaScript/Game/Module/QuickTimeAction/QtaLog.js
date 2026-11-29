"use strict";
var __decorate = this && this.__decorate || function (e, t, o, r)
{
    var a;
    c = arguments.length;
    s = c < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, o) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, o, r);
    else
        for (var _ = e.length - 1; 0 <= _; _--)(a = e[_]) && (s = (c < 3 ? a(s) : 3 < c ? a(t, o, s) : a(t, o)) || s);
    return 3 < c && s && Object.defineProperty(t, o, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QtaLog = void 0;
const Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
Macro_1 = require("../../../Core/Preprocessor/Macro");
QtaDefine_1 = require("./QtaDefine");
class QtaLog
{
    static A5(e, t, o, r, a)
    {
        var c = t?.QtaId ?? 0;
        s = t?.HandleId ?? 0;
        _ = t?.Source ?? 0;
        i = QtaDefine_1.descQtaState.get(t?.State ?? 0) ?? 0;
        t = t?.PendingResultType ?? 0;
        g = `[qta:${c}|hd:${s}|src:${_}|ste:${i}|ret:(${t})${QtaDefine_1.descQtaResult.get(t)??0}] ` + o;
        switch (e)
        {
            case 0:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 98, g, ...r);
                break;
            case 1:
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 98, g, ...r);
                break;
            case 2:
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 98, g, ...r);
                break;
            case 3:
                a ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Battle", 98, g, a, ...r) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 98, g, ...r)
        }
    }
    static Debug(e, t, ...o)
    {
        Info_1.Info.IsBuildDevelopmentOrDebug && this.A5(1, e, t, o)
    }
    static Info(e, t, ...o)
    {
        this.A5(0, e, t, o)
    }
    static Error(e, t, ...o)
    {
        this.A5(3, e, t, o)
    }
}
__decorate([Macro_1.MethodPruner], QtaLog, "Debug", null);
exports.QtaLog = QtaLog;
//# sourceMappingURL=QtaLog.js.map
