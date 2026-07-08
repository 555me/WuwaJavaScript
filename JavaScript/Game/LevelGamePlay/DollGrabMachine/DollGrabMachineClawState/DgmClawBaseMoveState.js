"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DgmClawBaseMoveState = void 0;
const Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
class DgmClawBaseMoveState
{
    constructor(t, e, s, i)
    {
        this.IsFirstEnter = !1;
        this.Owner = void 0;
        this.OwnerLocation = Vector_1.Vector.Create();
        this.OwnerScale = Vector_1.Vector.Create();
        this.OwnerRotation = Rotator_1.Rotator.Create();
        this.ClawActor = void 0;
        this.ClawRootActor = void 0;
        this.StateInternal = 0;
        this.NextStateMap = new Map;
        this.Owner = t;
        this.ClawActor = e;
        this.ClawRootActor = s;
        this.OwnerLocation.FromUeVector(i.GetLocation());
        this.OwnerScale.FromUeVector(i.GetScale3D());
        this.OwnerRotation.FromUeRotator(i.GetRotation().Rotator())
    }
    Enter()
    {}
    End()
    {
        EventSystem_1.EventSystem.EmitWithTarget(this.Owner.Entity, EventDefine_1.EEventName.OnDollGrabMachineClawStateEnd)
    }
    Exit()
    {}
    Update(t)
    {}
    Pause()
    {}
    Resume()
    {}
    get ClawState()
    {
        return this.StateInternal
    }
    get TargetState()
    {
        for (var [t, e] of this.NextStateMap.entries())
        {
            if (!e) return t;
            if (e()) return t
        }
    }
}
exports.DgmClawBaseMoveState = DgmClawBaseMoveState;
//# sourceMappingURL=DgmClawBaseMoveState.js.map
