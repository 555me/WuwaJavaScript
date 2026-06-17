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
        this.FN0 = 0;
        this.FN0 = t.PeekLastShootRound()
    }
    Restore()
    {
        super.Restore();
        this.Entity.MarkShotInRound(this.FN0)
    }
}
class WuWaGoBowTrapEntity extends WuWaGoGameplayEntityBase_1.WuWaGoGameplayEntityBase
{
    constructor(t, e, o, r)
    {
        super(IComponent_1.EWuWaGoEntityType.BowTrap, t, e, o);
        this.Z00 = Vector_1.Vector.Create();
        this.FN0 = -1;
        this.Z00 = WuWaGoBowTrapEntity.ev0(o)
    }
    get Direction()
    {
        return this.Z00
    }
    static ev0(t)
    {
        var e = Vector_1.Vector.Create();
        return t.Quaternion().RotateVector(Vector_1.Vector.RightVectorProxy, e);
        e.Set(Math.round(e.X), Math.round(e.Y), Math.round(e.Z)), e
    }
    CanShootInRound(t)
    {
        return "关卡.Common.状态.激活" === this.State && this.FN0 !== t
    }
    MarkShotInRound(t)
    {
        this.FN0 !== t && (this.MarkRollbackDirty(); this.FN0 = t)
    }
    PeekLastShootRound()
    {
        return this.FN0
    }
    Destroy()
    {
        this.FN0 = -1, super.Destroy()
    }
    CaptureRollback()
    {
        return new BowTrapRollbackCapture(this)
    }
    RestoreInitialStateForGameOver()
    {
        this.FN0 = -1;
        this.RestoreInitialStateWithStateChanged()
    }
    OnStateChanged(t)
    {
        this.SwitchSceneItemStateByGameplayEntityState(t)
    }
}
exports.WuWaGoBowTrapEntity = WuWaGoBowTrapEntity;
//# sourceMappingURL=WuWaGoBowTrapEntity.js.map
