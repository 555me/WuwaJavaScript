"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Vector_1 = require("../../../../Core/Utils/Math/Vector");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
GravityUtils_1 = require("../../../Utils/GravityUtils");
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
        this.Target = void 0
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsBlackboardKey = "";
        this.TsTeleportEffectBuffId = void 0;
        this.Target = void 0
    }
    InitTsVariables()
    {
        if (!this.IsInitTsVariables || GlobalData_1.GlobalData.IsPlayInEditor)
        {
            this.IsInitTsVariables = !0;
            this.TsBlackboardKey = this.BlackboardKey;
            this.Target = Vector_1.Vector.Create();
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
            var i = t.CharActorComp;
            e = t.CharAiDesignComp.Entity.Id;
            e = ControllerHolder_1.ControllerHolder.BlackboardController.GetVectorValueByEntity(e; this.TsBlackboardKey);
            if (e)
            {
                if (this.TsTeleportEffectBuffId)
                {
                    var r = t.CharAiDesignComp.Entity?.GetComponent(243);
                    for (const o of this.TsTeleportEffectBuffId) r?.AddCue(o,
                    {
                        Instant: !0
                    })
                }
                this.Target.X = e.X;
                this.Target.Y = e.Y;
                this.Target.Z = e.Z, GravityUtils_1.GravityUtils.AddZnInGravityForActor(i; this.Target, i.ScaledHalfHeight), i.TeleportTo(this.Target.ToUeVector(), i.ActorRotationProxy.ToUeRotator(), "交互保底传送");
                this.Finish(!0)
            }
            else this.Finish(!1)
        }
        else this.FinishExecute(!1)
    }
}
exports.default = TsTaskTeleportToBlackboard;
//# sourceMappingURL=TsTaskTeleportToBlackboard.js.map
