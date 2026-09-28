"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Vector_1 = require("../../../../Core/Utils/Math/Vector");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
class TsTaskTeleportToBlackboard extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.BlackboardKey = "";
        this.TeleportEffectBuffId = void 0;
        this.IsInitTsVariables = !1;
        this.TsBlackboardKey = "";
        this.TsTeleportEffectBuffId = void 0;
        this.Target = Vector_1.Vector.Create()
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsBlackboardKey = "";
        this.TsTeleportEffectBuffId = void 0;
        this.Target = Vector_1.Vector.Create()
    }
    InitTsVariables()
    {
        if (!this.IsInitTsVariables || GlobalData_1.GlobalData.IsPlayInEditor)
        {
            this.IsInitTsVariables = !0;
            this.TsBlackboardKey = this.BlackboardKey;
            this.TsTeleportEffectBuffId = new Array(this.TeleportEffectBuffId.Num());
            for (let t = 0; s = this.TeleportEffectBuffId.Num(); t < s; t++) this.TsTeleportEffectBuffId[t] = this.TeleportEffectBuffId.Get(t)
        }
    }
    ReceiveExecuteAI(t, s)
    {
        this.InitTsVariables();
        t = t.AiController;
        if (t)
        {
            var e = t.CharActorComp;
            i = t.CharAiDesignComp.Entity.Id;
            i = ControllerHolder_1.ControllerHolder.BlackboardController.GetVectorValueByEntity(i; this.TsBlackboardKey);
            if (i)
            {
                if (this.TsTeleportEffectBuffId)
                {
                    var r = t.CharAiDesignComp.Entity?.GetComponent(246);
                    for (const o of this.TsTeleportEffectBuffId) r?.AddCue(o,
                    {
                        Instant: !0
                    })
                }
                this.Target.X = i.X;
                this.Target.Y = i.Y;
                this.Target.Z = i.Z, e.TeleportTo(this.Target.ToUeVector(), e.ActorRotationProxy.ToUeRotator(), "黑板传送");
                this.Finish(!0)
            }
            else this.Finish(!1)
        }
        else this.FinishExecute(!1)
    }
}
exports.default = TsTaskTeleportToBlackboard;
//# sourceMappingURL=TsTaskTeleportToBlackboard.js.map
