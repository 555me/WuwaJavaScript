"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DgmClawMovingDownState = void 0;
const MathUtils_1 = require("../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../Manager/ModelManager");
DgmClawBaseMoveState_1 = require("./DgmClawBaseMoveState");
class DgmClawMovingDownState extends DgmClawBaseMoveState_1.DgmClawBaseMoveState
{
    constructor(t, s, i, e, a)
    {
        super(t, s, i, a);
        this.Ahp = 0;
        this.jnr = 0;
        this.SM0 = 0;
        this.MM0 = 0;
        this.EM0 = void 0;
        this.EM0 = e;
        this.StateInternal = 1;
        this.NextStateMap.set(3, void 0)
    }
    Enter()
    {
        var t;
        !this.IsFirstEnter && ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig && (this.IsFirstEnter = !0; t = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig; this.jnr = t.钩爪下探速度; this.MM0 = t.钩爪锁链缩放比例; this.Ahp = 100 * t.钩爪下探距离限制);
        this.Owner.StartClawTriggerOverlap();
        this.SM0 = 0
    }
    Update(t)
    {
        let s = this.jnr * t / 10;
        this.SM0 += s;
        this.SM0 >= this.Ahp && (s -= this.SM0 - this.Ahp), MathUtils_1.MathUtils.CommonTempVector.Set(0, 0, -s);
        var t = s / this.MM0;
        i = this.EM0.D_GetActorScale3D();
        i.Z += t;
        this.EM0.D_SetActorScale3D(i);
        this.ClawActor.K2_AddActorWorldOffset(MathUtils_1.MathUtils.CommonTempVector.ToUeVectorOld(), !1, void 0, !1);
        this.SM0 >= this.Ahp && this.End()
    }
}
exports.DgmClawMovingDownState = DgmClawMovingDownState;
//# sourceMappingURL=DgmClawMovingDownState.js.map
