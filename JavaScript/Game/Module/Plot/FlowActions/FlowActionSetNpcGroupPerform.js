"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FlowActionSetNpcGroupPerform = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
ModelManager_1 = require("../../../Manager/ModelManager");
SeqNpcPerformStateManager_1 = require("../Sequence/NpcPerformState/SeqNpcPerformStateManager");
FlowActionBase_1 = require("./FlowActionBase");
class FlowActionSetNpcGroupPerform extends FlowActionBase_1.FlowActionBase
{
    OnExecute()
    {
        var e = this.ActionInfo.Params;
        o = (e && e.PerformType || Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 46, "FlowActionSetNpcGroupPerform"), e.PerformType.Key);
        r = new UE.FName(o);
        e = (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 46, "FlowActionSetNpcGroupPerform", ["key", o], ["keyName", r]), SeqNpcPerformStateManager_1.SeqNpcPerformStateManager.Capture(e.PerformType.Type, o));
        e && (ModelManager_1.ModelManager.SequenceModel.NpcGroupPerform.push(r), ModelManager_1.ModelManager.SequenceModel.NpcRelationMap.set(r, e));
        this.FinishExecute(!0)
    }
    OnInterruptExecute()
    {
        this.OnExecute()
    }
    OnBackgroundExecute()
    {
        this.OnExecute()
    }
}
exports.FlowActionSetNpcGroupPerform = FlowActionSetNpcGroupPerform;
//# sourceMappingURL=FlowActionSetNpcGroupPerform.js.map
