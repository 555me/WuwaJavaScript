"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
class TsTaskResetRandomWeights extends TsTaskAbortImmediatelyBase_1.default {
    constructor() {
        super(...arguments), this.NodeKey = "", this.ResetAll = !1, this.WeightsOverride = new UE.TArray
    }
    Constructor() {
        super.Constructor()
    }
    ReceiveExecuteAI(e, s) {
        var t;
        e.AiController ? (t = e.GetAiComp()) ? (this.ResetAll ? t.ResetRandomNodes(void 0, this
            .WeightsOverride) : t.ResetRandomNodes(this.NodeKey, this.WeightsOverride), this.FinishExecute(!
                0)) : this.FinishExecute(!1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree",
            82, "错误的Controller类型", ["Type", e.GetClass()
                .GetName()
            ]), this.FinishExecute(!1))
    }
}
exports.default = TsTaskResetRandomWeights;
//# sourceMappingURL=TsTaskResetRandomWeights.js.map
