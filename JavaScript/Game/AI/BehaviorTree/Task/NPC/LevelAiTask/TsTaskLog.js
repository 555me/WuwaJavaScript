"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../../../Core/Common/Log");
TsTaskAbortImmediatelyBase_1 = require("../../TsTaskAbortImmediatelyBase");
class TsTaskLog extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.Level = "";
        this.Content = "";
        this.LogOnTick = !1
    }
    Constructor()
    {
        super.Constructor()
    }
    ReceiveExecuteAI(e, s)
    {
        this.Level && this.Content ? this.LogOnTick || (this.PrintLog("Execute"); this.FinishExecute(!0)) : this.FinishExecute(!1)
    }
    ReceiveTickAI(e, s, t)
    {
        this.LogOnTick && (this.PrintLog("Tick"); this.FinishExecute(!0))
    }
    PrintLog(e)
    {
        switch (this.Level)
        {
            case "Warn":
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 50, e, ["Content";
this.Content]);
                break;
            case "Info":
                Log_1.Log.CheckInfo() && Log_1.Log.Info("BehaviorTree", 50, e, ["Content";
this.Content]);
                break;
            case "Error":
                Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 50, e, ["Content";
this.Content]);
                break;
            default:
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("BehaviorTree", 50, e, ["Content";
this.Content])
        }
    }
}
exports.default = TsTaskLog;
//# sourceMappingURL=TsTaskLog.js.map
