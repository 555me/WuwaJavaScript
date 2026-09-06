"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
Time_1 = require("../../../../Core/Common/Time");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../GlobalData");
CharacterUnifiedStateTypes_1 = require("../../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes");
GravityUtils_1 = require("../../../Utils/GravityUtils");
class TsDecoratorCheckMoveStuck extends UE.BTDecorator_BlueprintBase
{
    constructor()
    {
        super(...arguments);
        this.MinMoveSpeedRate = 0;
        this.StuckDuration = 0;
        this.IsInitTsVariables = !1;
        this.TsMinMoveSpeedRate = 0;
        this.TsStuckDuration = 0;
        this.LastSampleTime = 0;
        this.LastSampleLocation = Vector_1.Vector.Create();
        this.LowSpeedDuration = 0;
        this.HasSample = !1;
        this.RealGroundStates = new Set([CharacterUnifiedStateTypes_1.ECharMoveState.Walk, CharacterUnifiedStateTypes_1.ECharMoveState.WalkStop, CharacterUnifiedStateTypes_1.ECharMoveState.Run, CharacterUnifiedStateTypes_1.ECharMoveState.RunStop, CharacterUnifiedStateTypes_1.ECharMoveState.Sprint, CharacterUnifiedStateTypes_1.ECharMoveState.SprintStop, CharacterUnifiedStateTypes_1.ECharMoveState.Dodge])
    }
    Constructor()
    {
        this.IsInitTsVariables = !1;
        this.TsMinMoveSpeedRate = 0;
        this.TsStuckDuration = 0;
        this.LastSampleTime = 0;
        this.LastSampleLocation = Vector_1.Vector.Create();
        this.LowSpeedDuration = 0;
        this.HasSample = !1;
        this.RealGroundStates = new Set([CharacterUnifiedStateTypes_1.ECharMoveState.Walk, CharacterUnifiedStateTypes_1.ECharMoveState.WalkStop, CharacterUnifiedStateTypes_1.ECharMoveState.Run, CharacterUnifiedStateTypes_1.ECharMoveState.RunStop, CharacterUnifiedStateTypes_1.ECharMoveState.Sprint, CharacterUnifiedStateTypes_1.ECharMoveState.SprintStop, CharacterUnifiedStateTypes_1.ECharMoveState.Dodge])
    }
    ResetSampleState()
    {
        this.HasSample = !1;
        this.LastSampleTime = 0;
        this.LowSpeedDuration = 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsMinMoveSpeedRate = this.MinMoveSpeedRate; this.TsStuckDuration = this.StuckDuration)
    }
    PerformConditionCheckAI(e, t)
    {
        e = (e?.AiController)?.CharActorComp;
        if (!e?.Valid) return !1;
        if (this.InitTsVariables(), !(this.TsStuckDuration <= 0 || this.TsMinMoveSpeedRate <= 0))
        {
            var i = Time_1.Time.WorldTime;
            if (!this.HasSample) return this.LastSampleTime = i;
            this.LastSampleLocation.DeepCopy(e.ActorLocationProxy);
            this.HasSample = !0;
            var r = i - this.LastSampleTime;
            if (!(r <= 0))
            {
                var s = e.ActorVelocityProxy;
                a = e.Entity.GetComponent(117)?.MoveState;
                a = void 0 !== a && this.RealGroundStates.has(a);
                h = r * MathUtils_1.MathUtils.MillisecondToSecond;
                s = a ? GravityUtils_1.GravityUtils.GetPlanarSizeSquared2dForActor(e, s) : s.SizeSquared();
                a = (a ? GravityUtils_1.GravityUtils.GetDistSquared2dForActor(e, e.ActorLocationProxy; this.LastSampleLocation) : Vector_1.Vector.DistSquared(e.ActorLocationProxy; this.LastSampleLocation)) / (h * h);
                h = (this.LastSampleLocation.DeepCopy(e.ActorLocationProxy); this.LastSampleTime = i, s * this.TsMinMoveSpeedRate * this.TsMinMoveSpeedRate);
                if (a < h)
                {
                    if (this.LowSpeedDuration += r; this.LowSpeedDuration >= this.TsStuckDuration) return !1
                }
                else this.LowSpeedDuration = 0
            }
        }
        return !0
    }
    ReceiveExecutionFinishAI(e, t, i)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("BehaviorTree", 118, "[CheckMoveStuck] ReceiveExecutionFinishAI", ["Controller", e?.GetName() ?? "Unknown"], ["Result", i]);
        this.ResetSampleState()
    }
    ReceiveObserverDeactivatedAI(e, t)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("BehaviorTree", 118, "[CheckMoveStuck] ReceiveObserverDeactivatedAI", ["Controller", e?.GetName() ?? "Unknown"]);
        this.ResetSampleState()
    }
}
exports.default = TsDecoratorCheckMoveStuck;
//# sourceMappingURL=TsDecoratorCheckMoveStuck.js.map
