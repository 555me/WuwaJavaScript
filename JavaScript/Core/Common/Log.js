"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.logDecorator = exports.asyncWithLogDecorator = exports.Log = exports.levelName = void 0;
const cpp_1 = require("cpp"),
    puerts_1 = require("puerts"),
    UE = require("ue"),
    LogDefine_1 = require("../Define/LogDefine"),
    Info_1 = require("./Info"),
    LogCaptureController_1 = require("./LogCaptureController"),
    Time_1 = require("./Time"),
    levelTrace = (cpp_1.KuroApplication.IsBuildShipping() && (cpp_1.KuroLoggingLibrary.RegisterTerminateDelegate(),
        cpp_1.KuroLoggingLibrary.PromoteGlobalLogVerbosity(4)), {
        [0]: !0,
        1: !1,
        2: !1,
        3: !1
    }),
    logProxy = (exports.levelName = {
        [0]: "E",
        1: "W",
        2: "I",
        3: "D"
    }, {
        [0]: puerts_1.logger.error,
        1: puerts_1.logger.warn,
        2: puerts_1.logger.info,
        3: puerts_1.logger.log
    }),
    DEFAULT_SKIP_INDEX = 2;
class Log {
    static SetJsDebugId(r) {
        r && 0 < r.length && (Log.U8 = `(${r})`, global.setDebugId(r))
    }
    static Initialize() {}
    static InitStat(r) {
        this.A8 = r.Create("Log.Print"), this.P8 = r.Create("Log.GetStack"), this.x8 = r.Create("Log.GetTSStack"),
            this.w8 = r.Create("Log.GetBpStack")
    }
    static SetLevel(r) {
        Log.B8 = r
    }
    static CheckError() {
        return 0 <= Log.B8
    }
    static CheckWarn() {
        return 1 <= Log.B8
    }
    static CheckInfo() {
        return 2 <= Log.B8
    }
    static CheckDebug() {
        return 3 <= Log.B8
    }
    static Error(r, o, t, ...e) {
        Log.b8(0, r, o, t, e, levelTrace[0])
    }
    static ErrorWithStack(r, o, t, e, ...i) {
        Log.b8(0, r, o, t, i, levelTrace[0], e)
    }
    static Warn(r, o, t, ...e) {
        Log.b8(1, r, o, t, e, levelTrace[1])
    }
    static Info(r, o, t, ...e) {
        Log.b8(2, r, o, t, e, levelTrace[2])
    }
    static Debug(r, o, t, ...e) {
        Log.b8(3, r, o, t, e, levelTrace[3])
    }
    static b8(t, e, i, g, n, a, L) {
        if (Log.o6 += 1, !(t > Log.B8)) {
            var [c, r] = LogDefine_1.logAuthorInfo[i];
            if (Log.q8 || r) {
                Log.A8?.Start();
                let r = `[${Log.o6}][${exports.levelName[t]}][${e}][${c}][${Time_1.Time.Frame}][${Log.ke()}] ` + g;
                var u = {};
                if (0 < n.length) {
                    r += " ";
                    for (const f of n) {
                        var s = f[0],
                            l = Log.G8(f[1]);
                        u[s] = l, r += `[${s}: ${l}]`
                    }
                }
                let o = void 0;
                (o = a ? Log.N8(L, L ? 0 : DEFAULT_SKIP_INDEX) : o) && (r = (r += "\n") + o), Log.Delegate?.(Log.o6,
                        t, e, i, g, u, o), logProxy[t](r), Info_1.Info.IsBuildDevelopmentOrDebug &&
                    LogCaptureController_1.LogCaptureController.RegisterCapture[t] && LogCaptureController_1
                    .LogCaptureController.LogCapture(t, e, i, r, o ?? ""), Log.A8?.Stop()
            }
        }
    }
    static ke() {
        var r = new Date;
        return `${r.getHours()}.${r.getMinutes()}.${r.getSeconds()}:` + r.getMilliseconds()
    }
    static O8(r) {
        let o = void 0;
        try {
            this.xau(), o = Log.DHa(r)
        } catch (r) {
            r instanceof Error ? Log.CheckError() && Log.ErrorWithStack("Log", 1, "Log 序列化异常", r, ["error", r
                .message
            ]) : Log.CheckError() && Log.Error("Log", 1, "Log 序列化异常", ["error", r])
        } finally {
            this.xau()
        }
        return o
    }
    static DHa(r) {
        if ("object" == typeof r && null !== r) {
            if (Log.Uau.has(r)) return "[Circular]";
            Log.Uau.add(r)
        }
        return JSON.stringify(r, Log.RHa)
            .replace(/"/g, "")
    }
    static xau() {
        Log.Uau.clear(), Log.Dau.clear()
    }
    static G8(r) {
        return void 0 === r ? "undefined" : null === r ? "null" : "string" == typeof r ? r : Log.k8 && "object" ==
            typeof r ? Log.O8(r) ?? "" : r.toString()
    }
    static N8(e, i) {
        Log.P8?.Start();
        var r = Error.prepareStackTrace;
        Error.prepareStackTrace = Log.F8;
        let g = void 0;
        if (e ? g = e.stack : (Error.captureStackTrace(Log.V8, Log.N8), g = Log.V8.stack, Log.V8.stack = void 0),
            Error.prepareStackTrace = r, g && Array.isArray(g)) {
            let o = "",
                t = "";
            for (let r = i; r < g.length; ++r) {
                var n, a, L, c, u = g[r];
                u && (n = ((n = u.getTypeName()) ? n + "." : "") + (u.getFunctionName() ?? ""), c = u
                .getFileName() ?? void 0, a = u.getLineNumber() ?? -1, u = u.getColumnNumber() ?? -1, L = Log
                    .H8(c, "JavaScript", 1), o += `	${n} (${L}:${a}:${u})
`, puerts_1.convertSourceMap) && c && 0 !== c.length && (Log.x8?.Start(), L = (0, puerts_1.convertSourceMap)(c +
                    ".map", a, u), Log.x8?.Stop(), L ? (c = Log.H8(L.source, "Src", 1), t += `	${n} (${c}:${L.line}:${L.column})
`) : t += "\tconvert source map fail\n")
            }
            let r = `JS 堆栈${Log.U8}:
`;
            return r += o, 0 < t.length && (r = (r += "TS 堆栈:a\n") + t), UE.KuroStaticLibrary
                .GetBlueprintCallstack && (Log.w8?.Start(), e = UE.KuroStaticLibrary.GetBlueprintCallstack(), Log.w8
                    ?.Stop(), e) && 0 < e.length && (r = r + "BP 堆栈:\n" + e), Log.P8?.Stop(), r
        }
        Log.P8?.Stop()
    }
    static H8(r, o, t) {
        var e;
        return r && 0 !== r.length ? 0 < (e = r.indexOf(o)) ? r.substring(e + o.length + t) : r : "unknown"
    }
    static GenLogId() {
        return ++Log.o6
    }
}

function asyncWithLogDecorator(g, n, a) {
    return (r, t, o) => {
        const e = o.value;
        async function i(...r) {
            Log.CheckInfo() && Log.Info(g, n, a + " 开始执行 " + t);
            try {
                var o = await e.call(this, ...r);
                return Log.CheckInfo() && Log.Info(g, n, a + " 执行完成 " + t), o
            } catch (r) {
                throw r instanceof Error ? (Log.CheckError() && Log.ErrorWithStack(g, n, a + " 执行异常", r, [
                    "error", r.message
                ]), r) : (Log.CheckError() && Log.Error(g, n, a + " 执行异常", ["error", r]), new Error(a))
            }
        }
        return Object.defineProperty(i, "name", {
            value: e.name,
            writable: !1,
            configurable: !0
        }), o.value = i, o
    }
}

function logDecorator(g, n, a) {
    return (r, e, o) => {
        const i = o.value;

        function t(...r) {
            var o = String(e);
            Log.CheckInfo() && Log.Info(g, n, a + " 开始执行 " + o);
            try {
                var t = i.apply(this, r);
                return Log.CheckInfo() && Log.Info(g, n, a + " 执行完成 " + o), t
            } catch (r) {
                throw r instanceof Error ? (Log.CheckError() && Log.ErrorWithStack(g, n, a + " 执行异常", r, ["error", r
                    .message
                ]), r) : (Log.CheckError() && Log.Error(g, n, a + " 执行异常", ["error", r]), new Error(a))
            }
        }
        return Object.defineProperty(t, "name", {
            value: i.name,
            writable: !1,
            configurable: !0
        }), o.value = t, o
    }
}(exports.Log = Log)
.B8 = 3, Log.k8 = !0, Log.q8 = !1, Log.o6 = 0, Log.Delegate = void 0, Log.A8 = void 0, Log.P8 = void 0, Log.x8 = void 0,
    Log.w8 = void 0, Log.Uau = new Set, Log.Dau = new Set, Log.U8 = "", Log.RHa = (r, t) => {
        if (void 0 === t) return "undefined";
        switch (typeof t) {
            case "bigint":
                return t.toString() + "n";
            case "function":
                return t.toString();
            case "object":
                if (null === t) return "null";
                if (Log.Dau.has(t)) return "[Circular]";
                Log.Dau.add(t);
                var o = t;
                if ("function" == typeof o.ToString) return o.ToString();
                o = t.__proto__;
                if (!(t instanceof Array && o.toString === Array.prototype.toString)) {
                    if (o.toString !== Object.prototype.toString) return t.toString();
                    if (t instanceof Set) {
                        let r = "Set(";
                        for (const i of t) 0 < r.length && (r += ","), r += Log.DHa(i);
                        return r += ")"
                    }
                    if (t instanceof Map) {
                        let r = "Map(";
                        for (const g of t) 0 < r.length && (r += ","), r += `[${Log.DHa(g[0])}, ${Log.DHa(g[1])}]`;
                        return r += ")"
                    }
                    if (t instanceof UE.TMap) {
                        let o = "";
                        for (let r = 0; r < t.Num(); r++) {
                            0 === o.length ? o += "TMap(" : o += ",";
                            var e = t.GetKey(r);
                            o += `[${Log.DHa(e)}, ${Log.DHa(t.Get(e))}]`
                        }
                        return o += ")"
                    }
                    if (t instanceof UE.TArray) {
                        let o = "";
                        for (let r = 0; r < t.Num(); r++) 0 === o.length ? o += "TArray(" : o += ",", o +=
                            `[${Log.DHa(t.Get(r))}]`;
                        return o += ")"
                    }
                    if (t instanceof UE.TSet) {
                        let o = "";
                        for (let r = 0; r < t.Num(); r++) 0 === o.length ? o += "TSet(" : o += ",", o +=
                            `[${Log.DHa(t.Get(r))}]`;
                        return o += ")"
                    }
                }
                return t;
            default:
                return t
        }
    }, Log.F8 = (r, o) => o, Log.V8 = {
        stack: void 0
    }, exports.asyncWithLogDecorator = asyncWithLogDecorator, exports.logDecorator = logDecorator;
//# sourceMappingURL=Log.js.map
