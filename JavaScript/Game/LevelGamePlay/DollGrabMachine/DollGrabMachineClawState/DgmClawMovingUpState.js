"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DgmClawMovingUpState = void 0;
const MathUtils_1 = require("../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../Manager/ModelManager");
DgmClawBaseMoveState_1 = require("./DgmClawBaseMoveState");
class DgmClawMovingUpState extends DgmClawBaseMoveState_1.DgmClawBaseMoveState
{
    constructor(t, s, i, e, a)
    {
        super(t, s, i, a);
        this.jnr = 0;
        this.EM0 = void 0;
        this.MM0 = 0;
        this.IM0 = 0;
        this.TM0 = 0;
        this.StateInternal = 2;
        this.EM0 = e;
        this.NextStateMap.set(0, () => this.Owner.IsMachineActive);
        this.NextStateMap.set(5, () => !this.Owner.IsMachineActive)
    }
    Enter()
    {
        var t;
        !this.IsFirstEnter && ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig && (this.IsFirstEnter = !0; t = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig; this.jnr = t.钩爪上升速度; this.MM0 = t.钩爪锁链缩放比例; this.IM0 = 100 * t.钩爪下探距离限制);
        this.TM0 = 0
    }
    Update(t)
    {
        let s = this.jnr * t / 10;
        this.TM0 += s;
        var t = this.TM0 >= this.IM0;
        i = (t && (s -= this.TM0 - this.IM0), MathUtils_1.MathUtils.CommonTempVector.Set(0, 0, s), s / this.MM0);
        e = this.EM0.D_GetActorScale3D();
        e.Z -= i;
        this.EM0.D_SetActorScale3D(e);
        this.ClawActor.K2_AddActorWorldOffset(MathUtils_1.MathUtils.CommonTempVector.ToUeVectorOld(), !1, void 0, !1), t && this.End()
    }
}
exports.DgmClawMovingUpState = DgmClawMovingUpState;
//# sourceMappingURL=DgmClawMovingUpState.js.map
