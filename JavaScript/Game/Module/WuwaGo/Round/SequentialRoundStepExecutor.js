"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SequentialRoundStepExecutor = void 0;
const Log_1 = require("../../../../Core/Common/Log");
class SequentialRoundStepExecutor
{
    constructor(t, o, e, i)
    {
        this.xk0 = t;
        this.Bk0 = o;
        this.kk0 = e;
        this.B00 = i
    }
    async Execute(t, o, e)
    {
        var i = this.xk0(t);
        if (i)
        {
            for (const s of o)
            {
                if (this.Bk0() !== e) return void this.kk0();
                if (i.includes(s) && (this.kk0(s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "开始行动", ["type", s.Type], ["id", s.Id]), await s.ExecuteAction(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "结束行动", ["type", s.Type], ["id", s.Id]); this.B00(e))) return void this.kk0()
            }
            this.kk0()
        }
    }
}
exports.SequentialRoundStepExecutor = SequentialRoundStepExecutor;
//# sourceMappingURL=SequentialRoundStepExecutor.js.map
