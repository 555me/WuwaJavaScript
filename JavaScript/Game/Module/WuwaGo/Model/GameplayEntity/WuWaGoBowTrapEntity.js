"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoBowTrapEntity = void 0;
const Vector_1 = require("../../../../../Core/Utils/Math/Vector");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
WuWaGoGameplayEntityBase_1 = require("./WuWaGoGameplayEntityBase");
class BowTrapRollbackCapture extends WuWaGoGameplayEntityBase_1.GameplayEntityRollbackCapture
{
    constructor(t)
    {
        super(t);
        this.u30 = 0;
        this.u30 = t.PeekLastShootRound()
    }
    Restore()
    {
        super.Restore();
        this.Entity.MarkShotInRound(this.u30)
    }
}
class WuWaGoBowTrapEntity extends WuWaGoGameplayEntityBase_1.WuWaGoGameplayEntityBase
{
    constructor(t, e, o, r)
    {
        super(IComponent_1.EWuWaGoEntityType.BowTrap, t, e, o);
        this.sv0 = Vector_1.Vector.Create();
        this.u30 = -1;
        this.sv0 = WuWaGoBowTrapEntity.av0(o)
    }
    get Direction()
    {
        return this.sv0
    }
    static av0(t)
    {
        var e = Vector_1.Vector.Create();
        return t.Quaternion().RotateVector(Vector_1.Vector.RightVectorProxy, e);
        e.Set(Math.round(e.X), Math.round(e.Y), Math.round(e.Z)), e
    }
    CanShootInRound(t)
    {
        return "关卡.Common.状态.激活" === this.State && this.u30 !== t
    }
    MarkShotInRound(t)
    {
        this.u30 !== t && (this.MarkRollbackDirty(); this.u30 = t)
    }
    PeekLastShootRound()
    {
        return this.u30
    }
    Destroy()
    {
        this.u30 = -1, super.Destroy()
    }
    CaptureRollback()
    {
        return new BowTrapRollbackCapture(this)
    }
    RestoreInitialStateForGameOver()
    {
        this.u30 = -1;
        this.RestoreInitialStateWithStateChanged()
    }
    OnStateChanged(t)
    {
        this.SwitchSceneItemStateByGameplayEntityState(t)
    }
}
exports.WuWaGoBowTrapEntity = WuWaGoBowTrapEntity;
//# sourceMappingURL=WuWaGoBowTrapEntity.js.map
