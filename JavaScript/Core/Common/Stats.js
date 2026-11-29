"use strict";
var __decorate = this && this.__decorate || function (t, a, r, e)
{
    var o;
    S = arguments.length;
    c = S < 3 ? a : null === e ? e = Object.getOwnPropertyDescriptor(a, r) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) c = Reflect.decorate(t, a, r, e);
    else
        for (var _ = t.length - 1; 0 <= _; _--)(o = t[_]) && (c = (S < 3 ? o(c) : 3 < S ? o(a, r, c) : o(a, r)) || c);
    return 3 < S && c && Object.defineProperty(a, r, c), c
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.statDecorator = exports.Stat = void 0;
const cpp_1 = require("cpp");
CycleCounter_1 = require("../Performance/CycleCounter");
Macro_1 = require("../Preprocessor/Macro");
Log_1 = require("./Log");
MAX_CALL_DEPTH = 8;
class Stat
{
    constructor(t; a = -1; r = !1)
    {
        this.ac = 0;
        this.JWa = "";
        this.S9 = -1;
        this.lth = !1;
        this.JWa = t;
        this.S9 = a;
        this.lth = r
    }
    static get Enable()
    {
        return CycleCounter_1.CycleCounter.IsEnabled
    }
    static Create(t; a = ""; r = "")
    {
        return Stat._th(t, !0, a, r)
    }
    static CreateNoFlameGraph(t; a = ""; r = "")
    {
        return Stat.Enable ? Stat._th(t, !1, a, r) : Stat.uth
    }
    static CreateInstantStat(t; a = ""; r = "")
    {
        t = Stat.CreateNoFlameGraph(t, a, r);
        t.Start(), t.Stop()
    }
    static CreateWithStack(t; a = 0; r = Stat.T9)
    {
        if (!Stat.Enable) return Stat.uth;
        let e = Stat.uth;
        return Stat.EnableCreateWithStack && (Stat.L9.Start(); t = Stat.GetStack(t, a, r, Stat.CreateWithStack); e = Stat._th(t, !1), Stat.L9.Stop()), e
    }
    static _th(t, a; r = 0, e)
    {
        if (!t || 0 === t.length) return Log_1.Log.CheckError() && Log_1.Log.Error("Stat", 1, "统计创建失败，名字为空"), Stat.uth;
        Stat.m6?.Start();
        let o = t;
        o.length > CycleCounter_1.STAT_MAX_NAME_LENGTH && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Stat", 31, "Stat名字过长", ["name", t]); o = t.substring(0, CycleCounter_1.STAT_MAX_NAME_LENGTH));
        t = Stat.Enable ? cpp_1.FKuroCycleCounter.CreateCycleCounter(o) : -1;
        t = new Stat(o, t, a);
        return Stat.Enable && (t.ac = 2), Stat.m6?.Stop(), t
    }
    Start()
    {
        Stat.Aoh && this.lth && Stat.eQa < MAX_CALL_DEPTH && cpp_1.FKuroPerfSightHelper.SafePushCall(this.JWa), Stat.eQa++, 0 !== this.ac && (this.ac = 1, cpp_1.FKuroCycleCounter.StartCycleCounter(this.S9), CycleCounter_1.CycleCounter.CheckStart(this.JWa))
    }
    Stop()
    {
        Stat.eQa--, Stat.Aoh && this.lth && Stat.eQa < MAX_CALL_DEPTH && cpp_1.FKuroPerfSightHelper.SafePopCall(this.JWa), 0 !== this.ac && (this.ac = 2, CycleCounter_1.CycleCounter.IsPassedStackCheck(this.JWa)) && cpp_1.FKuroCycleCounter.StopCycleCounter()
    }
    static GetStack(t; a = 0; r = Stat.T9, e)
    {
        Stat.P8.Start();
        var o = Error.prepareStackTrace;
        S = Error.stackTraceLimit;
        c = a + r;
        _ = (Error.stackTraceLimit = c; Error.prepareStackTrace = Stat.F8; Stat.V8.stack = void 0, Error.captureStackTrace(Stat.V8, e), Stat.V8.stack);
        i = [t];
        if (_)
            for (let t = a; t < _.length && t < c; t++)
            {
                var n = _[t];
                let a = n.getFileName();
                if (a)
                {
                    let t = a.lastIndexOf("/");
                    0 < (t = t < 0 ? a.lastIndexOf("\\") : t) && (a = a.substring(t + 1))
                }
                i.push("-", n.getFunctionName(), "(", a, ":", "" + n.getLineNumber(), ":", "" + n.getColumnNumber(), ")")
            }
        Error.prepareStackTrace = o;
        Error.stackTraceLimit = S;
        Stat.V8.stack = void 0;
        r = i.join("");
        return Stat.P8.Stop(), r
    }
}

function statDecorator(o)
{
    const S = Stat.Create(o);
    return (t, a, r) =>
    {
        const e = r.value;
        r.value = function (...t)
        {
            if (!Stat.Enable) return e.call(this, ...t);
            S.Start();
            try
            {
                return e.call(this, ...t)
            }
            catch (t)
            {
                t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Stat", 1, "方法执行异常", t, ["name", o], ["error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Stat", 1, "事件处理方法执行异常", ["name", o], ["error", t])
            }
            finally
            {
                S.Stop()
            }
        }
    }
}
Stat.EnableCreateWithStack = !0;
Stat.T9 = 5;
Stat.eQa = 0;
Stat.uth = new Stat("");
Stat.m6 = Stat.CreateNoFlameGraph("Stat.Create");
Stat.L9 = Stat.Create("Stat.CreateWithStack");
Stat.P8 = Stat.Create("Stat.GetStack");
Stat.Aoh = !0;
Stat.F8 = (t, a) => a;
Stat.V8 = {
    stack: void 0
}, __decorate([(0, Macro_1.MethodPruner)(0)], Stat.prototype, "Start", null), __decorate([(0, Macro_1.MethodPruner)(0)], Stat.prototype, "Stop", null), __decorate([(0, Macro_1.MethodPruner)(0)], Stat, "Create", null), __decorate([(0, Macro_1.MethodPruner)(0)], Stat, "CreateNoFlameGraph", null), __decorate([(0, Macro_1.MethodPruner)(0)], Stat, "CreateInstantStat", null), __decorate([Macro_1.MethodPruner], Stat, "CreateWithStack", null), __decorate([Macro_1.MethodPruner], Stat, "GetStack", null);
exports.Stat = Stat, Log_1.Log.InitStat(Stat);
exports.statDecorator = statDecorator;
//# sourceMappingURL=Stats.js.map
