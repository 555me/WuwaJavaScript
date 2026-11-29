"use strict";
var __decorate = this && this.__decorate || function (e, s, t, a)
{
    var r;
    o = arguments.length;
    i = o < 3 ? s : null === a ? a = Object.getOwnPropertyDescriptor(s, t) : a;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, s, t, a);
    else
        for (var n = e.length - 1; 0 <= n; n--)(r = e[n]) && (i = (o < 3 ? r(i) : 3 < o ? r(s, t, i) : r(s, t)) || i);
    return 3 < o && i && Object.defineProperty(s, t, i), i
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiAsyncTaskManager = void 0;
const Log_1 = require("../../../Core/Common/Log");
Macro_1 = require("../../../Core/Preprocessor/Macro");
UiAsyncTaskQueue_1 = require("./UiAsyncTaskQueue");
class UiAsyncTaskManager
{
    constructor(e = !1)
    {
        this.ShowLogInfo = e;
        this.Rk_ = void 0
    }
    async RunTask(e)
    {
        this.Rk_ || (this.Rk_ = new Map);
        var s = e.Name;
        let t = this.Rk_.get(s);
        return t || ((t = new UiAsyncTaskQueue_1.UiAsyncTaskQueue).RunAfterCallback = this.gjd.bind(this); this.Rk_.set(s, t)), t.EnQueue(e);
        this.LogInfo(), t.ProcessQueue(), await e.Promise
    }
    CancelAllTask()
    {
        if (this.Rk_ && 0 !== this.Rk_.size)
        {
            for (const e of this.Rk_.values()) e.Cancel();
            this.Rk_.clear()
        }
    }
    CancelPendingByName(e)
    {
        this.Rk_?.get(e)?.CancelPending()
    }
    gjd()
    {
        this.LogInfo()
    }
    LogInfo(s)
    {
        if (this.ShowLogInfo && this.Rk_?.size)
        {
            var t, a;
            r = [];
            o = [];
            let e = 0;
            for ([t, a] of this.Rk_)
                if (a.TaskQueue)
                {
                    var i = [];
                    a.CurrentRunningTask && i.push(a.CurrentRunningTask.LogInfo?.() ?? "LogInfo is null");
                    for (let e = 0; e < a.TaskQueue.Size; e++)
                    {
                        var n = a.TaskQueue.Get(e);
                        i.push(n.LogInfo?.() ?? "LogInfo is null")
                    }
                    i.length <= 0 || (r.push(`(${r.length}) ` + t), o.push(i); e = Math.max(e, i.length))
                } if (0 !== r.length)
            {
                var c = "\t| ";
                l = [];
                f = (l.push(`
[UiAsyncTaskManager] Log Start ;
 Key = ` + s), l.push(`[N]	| ` + r.join(c)), "-".repeat(2 * l[1].length));
                l.push(f);
                for (let s = 0; s < e; s++)
                {
                    var u = [];
                    for (let e = 0; e < o.length; e++)
                    {
                        var h = o[e][s];
                        h && u.push(`(${e}) ` + h)
                    }
                    l.push(`[${s+1}]	| ` + u.join(c)), l.push(f)
                }
                l.push("[UiAsyncTaskManager] Log End"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiAsyncTask", 70, l.join("\n"))
            }
        }
    }
}
__decorate([Macro_1.MethodPruner], UiAsyncTaskManager.prototype, "LogInfo", null);
exports.UiAsyncTaskManager = UiAsyncTaskManager;
//# sourceMappingURL=UiAsyncTaskManager.js.map
