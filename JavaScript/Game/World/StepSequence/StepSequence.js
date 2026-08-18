"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.StepSequence = exports.SequenceContext = void 0;
const Log_1 = require("../../../Core/Common/Log");
class SequenceContext
{
    constructor(e)
    {
        this.m_y = e;
        this.VY0 = !1
    }
    Stop()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "StepSequence:请求提前结束(Stop)");
        this.VY0 = !0
    }
    get IsStopRequested()
    {
        return this.VY0
    }
    Abort()
    {
        this.m_y.Abort()
    }
}
exports.SequenceContext = SequenceContext;
class StepSequence
{
    constructor()
    {
        this.g_y = [];
        this.C_y = void 0;
        this.p_y = void 0
    }
    AddStep(e)
    {
        return this.g_y.push(e), this
    }
    SetOnAbort(e)
    {
        return this.C_y = e, this
    }
    SetFinally(e)
    {
        return this.p_y = e, this
    }
    static async v_y(e, t)
    {
        t = t.Promise;
        return t ? Promise.race([e.then(() => !1), t.then(() => !0)]) : (await e, !1)
    }
    async Run(o)
    {
        var r = new SequenceContext(o);
        let n = !1;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "StepSequence:开始执行", ["步骤数";
this.g_y.length]);
        try
        {
            for (let t = 0; t < this.g_y.length; t++)
            {
                var S = this.g_y[t];
                if (o.Aborted)
                {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "StepSequence:步前检测到打断,停止推进", ["步骤索引", t]);
                    n = !0;
                    break
                }
                Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "StepSequence:执行步骤", ["步骤索引", t]);
                let e = !1;
                try
                {
                    e = await StepSequence.v_y(Promise.resolve(S(r)), o)
                }
                catch (e)
                {
                    Log_1.Log.CheckError() && Log_1.Log.Error("World", 40, "StepSequence:步骤执行异常", ["error", String(e)]);
                    n = !0;
                    break
                }
                if (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "StepSequence:步骤race完成", ["步骤索引", t], ["是否打断", e]), e || o.Aborted)
                {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "StepSequence:步骤被中断,停止推进", ["步骤索引", t]);
                    n = !0;
                    break
                }
                if (r.IsStopRequested)
                {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "StepSequence:请求提前结束,停止推进", ["步骤索引", t]);
                    break
                }
            }
        }
        finally
        {
            if (n)
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "StepSequence:执行OnAbort收尾");
                try
                {
                    this.C_y?.()
                }
                catch (e)
                {
                    Log_1.Log.CheckError() && Log_1.Log.Error("World", 40, "StepSequence:OnAbort收尾异常", ["error", String(e)])
                }
            }
            Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "StepSequence:执行Finally收尾");
            try
            {
                this.p_y?.()
            }
            catch (e)
            {
                Log_1.Log.CheckError() && Log_1.Log.Error("World", 40, "StepSequence:Finally收尾异常", ["error", String(e)])
            }
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "StepSequence:结束", ["是否被打断", n])
    }
}
exports.StepSequence = StepSequence;
//# sourceMappingURL=StepSequence.js.map
