"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../Core/Common/Log");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
class TsTaskRandomInt extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.Mode = 0;
        this.Min = 0;
        this.Max = 0;
        this.IntValueArray = void 0;
        this.IntWeightArray = void 0;
        this.BlackboardKeyWriteTo = "";
        this.IsInitTsVariables = !1;
        this.TsMode = 0;
        this.TsMin = 0;
        this.TsMax = 0;
        this.TsValues = [];
        this.TsWeights = [];
        this.TsTotalWeight = 0;
        this.TsBlackboardKeyWriteTo = ""
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsMode = 0;
        this.TsMin = 0;
        this.TsMax = 0;
        this.TsValues = [];
        this.TsWeights = [];
        this.TsTotalWeight = 0;
        this.TsBlackboardKeyWriteTo = ""
    }
    InitTsVariables()
    {
        if ((!this.IsInitTsVariables || GlobalData_1.GlobalData.IsPlayInEditor) && (this.IsInitTsVariables = !0; this.TsMode = this.Mode; this.TsMin = this.Min; this.TsMax = this.Max; this.TsBlackboardKeyWriteTo = this.BlackboardKeyWriteTo; 1 === this.TsMode))
        {
            this.TsValues = [];
            this.TsWeights = [];
            this.TsTotalWeight = 0;
            var s = this.IntValueArray.Num();
            i = this.IntWeightArray.Num();
            for (let t = 0; t < s; t++)
            {
                var h = this.IntValueArray.Get(t);
                e = t < i ? this.IntWeightArray.Get(t) : 1;
                this.TsValues.push(h);
                this.TsWeights.push(e);
                this.TsTotalWeight += e
            }
        }
    }
    ReceiveExecuteAI(t, s)
    {
        this.InitTsVariables();
        var h = t.AiController;
        if (h)
        {
            let i = 0;
            if (1 === this.TsMode)
            {
                if (0 === this.TsValues.length || this.TsTotalWeight <= 0) return Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "TsTaskRandomInt集合为空或权重总和为0"), void this.FinishExecute(!1);
                let s = Math.random() * this.TsTotalWeight;
                for (let t = 0; t < this.TsValues.length; t++)
                    if ((s -= this.TsWeights[t]) <= 0)
                    {
                        i = this.TsValues[t];
                        break
                    }
            }
            else i = Math.floor(Math.random() * (this.TsMax - this.TsMin + 1)) + this.TsMin;
            ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(h.CharAiDesignComp.Entity.Id; this.TsBlackboardKeyWriteTo, i);
            this.FinishExecute(!0)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type";
t.GetClass().GetName()]);
        this.FinishExecute(!1)
    }
}
exports.default = TsTaskRandomInt;
//# sourceMappingURL=TsTaskRandomInt.js.map
