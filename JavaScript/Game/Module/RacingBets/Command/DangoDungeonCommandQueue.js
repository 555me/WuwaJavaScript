"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoDungeonCommandQueue = void 0;
const cpp_1 = require("cpp");
Log_1 = require("../../../../Core/Common/Log");
Macro_1 = require("../../../../Core/Preprocessor/Macro");
class DangoDungeonCommandQueue
{
    constructor()
    {
        this.CurCommandActionIndex = 0;
        this.ckc = !1;
        this._kc = [];
        this.HFc = void 0;
        this.pR1 = new Map;
        this.kG1 = void 0;
        this.oUe = 0
    }
    Init()
    {
        this.av()
    }
    AddCommand(t)
    {
        this.ckc || this._kc.push(t)
    }
    Abort()
    {
        this.kG1 && (this.kG1.IsAborted = !0);
        this.ckc = !0
    }
    async Execute()
    {
        for (; 0 < this._kc.length && !this.ckc;) try
        {
            var t = cpp_1.KuroTime.GetMicroseconds64();
            e = (this.kG1 = this._kc.shift(), 0 < this.kG1.ActionIndex && (this.CurCommandActionIndex = this.kG1.ActionIndex), await this.kG1.Execute(), cpp_1.KuroTime.GetMicroseconds64());
            this.oUe += e - t;
            this.vR1(this.kG1.CommandType, e - t)
        }
        catch (t)
        {
            t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("RacingBetsDungeon", 59, "DangoDungeonCommandQueue Execute异常", t, ["error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("RacingBetsDungeon", 59, "DangoDungeonCommandQueue Execute异常", ["error", t])
        }
        this.yR1();
        this.OnEnd(this.ckc)
    }
    vR1(t, e)
    {
        var o;
        Macro_1.NOT_SHIPPING_ENVIRONMENT && ((o = this.pR1.get(t)) ? (o.TotalTime += e, o.Count += 1) : this.pR1.set(t,
        {
            TotalTime: e,
            Count: 1
        }))
    }
    yR1()
    {
        if (Macro_1.NOT_SHIPPING_ENVIRONMENT)
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBetsDungeon", 59, "DangoDungeonCommandQueue Stats", ["TotalTime";
this.oUe.toString()]);
            for (var [t, e] of this.pR1) Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBetsDungeon", 59, "DangoDungeonCommandQueue Stats", ["CommandType", t], ["AverageTime", (e.TotalTime / e.Count).toString()], ["TotalTime", e.TotalTime.toString()], ["Count", e.Count.toString()])
        }
    }
    OnEnd(t)
    {
        this.HFc && this.HFc(t);
        this.av()
    }
    av()
    {
        this.oUe = 0;
        this.CurCommandActionIndex = 0;
        this.pR1.clear();
        this.ckc = !1;
        this._kc = [];
        this.HFc = void 0
    }
    BindCommandQueueEndCallBack(t)
    {
        this.HFc = t
    }
}
exports.DangoDungeonCommandQueue = DangoDungeonCommandQueue;
//# sourceMappingURL=DangoDungeonCommandQueue.js.map
