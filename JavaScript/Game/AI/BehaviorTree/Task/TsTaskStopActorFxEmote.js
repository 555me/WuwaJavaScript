"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../Core/Common/Log");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
class TsTaskStopActorFxEmote extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.StopAll = !1;
        this.SocketNames = void 0
    }
    Constructor()
    {
        super.Constructor()
    }
    ReceiveExecuteAI(e, o)
    {
        var r = e.AiController;
        if (r)
        {
            r = r.CharActorComp;
            if (r)
            {
                var t = r.Entity.Id;
                if (this.StopAll) ControllerHolder_1.ControllerHolder.ActorFxEmoteController.StopEntity(t);
                else
                {
                    var s = this.SocketNames;
                    if (s)
                        for (let e = 0; e < s.Num(); e++) ControllerHolder_1.ControllerHolder.ActorFxEmoteController.StopSocket(t; s.Get(e))
                }
                this.FinishExecute(!0)
            }
            else this.FinishExecute(!1)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "[TsTaskStopActorFxEmote] 错误的Controller类型", ["Type";
e.GetClass().GetName()]);
        this.FinishExecute(!1)
    }
}
exports.default = TsTaskStopActorFxEmote;
//# sourceMappingURL=TsTaskStopActorFxEmote.js.map
