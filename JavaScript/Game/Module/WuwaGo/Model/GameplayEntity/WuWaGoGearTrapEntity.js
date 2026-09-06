"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoGearTrapEntity = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
WuWaGoDefine_1 = require("../../WuWaGoDefine");
WuWaGoGameplayEntityBase_1 = require("./WuWaGoGameplayEntityBase");
class GearTrapRollbackCapture extends WuWaGoGameplayEntityBase_1.GameplayEntityRollbackCapture
{
    constructor(t)
    {
        super(t);
        this.xsr = void 0;
        this.cC = void 0;
        this.uK0 = void 0;
        this.hwe = void 0;
        this.Ek0 = void 0;
        this.xsr = Vector_1.Vector.Create();
        this.xsr.DeepCopy(t.MoveDirection);
        this.cC = Vector_1.Vector.Create();
        this.cC.DeepCopy(t.Position);
        this.uK0 = Vector_1.Vector.Create();
        this.uK0.DeepCopy(t.Coordinate);
        this.hwe = Rotator_1.Rotator.Create();
        this.hwe.DeepCopy(t.Rotator);
        this.Ek0 = t.PeekPendingAttackTargetUnitId()
    }
    Restore()
    {
        super.Restore();
        this.Entity.UpdatePosition(this.cC);
        this.Entity.SetCoordinate(this.uK0);
        this.Entity.SetRotator(this.hwe);
        this.Entity.SetMoveDirection(this.xsr);
        this.Entity.SetPendingAttackTargetUnitIdForRollback(this.Ek0)
    }
}
class WuWaGoGearTrapEntity extends WuWaGoGameplayEntityBase_1.WuWaGoGameplayEntityBase
{
    constructor(t, i, e, s)
    {
        super(IComponent_1.EWuWaGoEntityType.Gear, t, i, e);
        this._v0 = [];
        this.uv0 = Vector_1.Vector.Create();
        this.e30 = Rotator_1.Rotator.Create();
        this.cv0 = Vector_1.Vector.Create();
        this.n5t = Vector_1.Vector.Create();
        this.Ek0 = void 0;
        this.Yp0 = (t, i, e) =>
        {
            this.bk0(e)
        };
        this._v0 = [...s.GridEntityIds];
        this.uv0.DeepCopy(i);
        this.e30.DeepCopy(e);
        this.n5t.DeepCopy(i)
    }
    get TrackEntityIds()
    {
        return this._v0
    }
    get MoveDirection()
    {
        return this.cv0
    }
    get Position()
    {
        return this.n5t
    }
    get InitialCoordinate()
    {
        return this.uv0
    }
    Destroy()
    {
        this.Ek0 = void 0;
        this.ResetToInitialPosition(), super.Destroy()
    }
    CaptureRollback()
    {
        return new GearTrapRollbackCapture(this)
    }
    SetMoveDirection(t)
    {
        this.MarkRollbackDirty();
        this.cv0.DeepCopy(t)
    }
    UpdateRotator(t)
    {
        this.SetRotator(t)
    }
    ReverseMoveDirection()
    {
        this.MarkRollbackDirty();
        this.cv0.Set(-this.cv0.X, -this.cv0.Y, -this.cv0.Z)
    }
    HasMoveDirection()
    {
        return !this.cv0.IsNearlyZero()
    }
    LogStay()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 19, "齿轮轨道中断，保持原地", ["coordinate";
this.n5t], ["direction";
this.cv0])
    }
    LogMove()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 19, "齿轮移动", ["coordinate";
this.n5t], ["direction";
this.cv0])
    }
    UpdatePosition(t)
    {
        this.MarkRollbackDirty();
        this.n5t.DeepCopy(t);
        this.SetCoordinate(t)
    }
    ConsumePendingAttackTargetUnitId()
    {
        var t = this.Ek0;
        return this.MarkRollbackDirty();
        this.Ek0 = void 0, t
    }
    PeekPendingAttackTargetUnitId()
    {
        return this.Ek0
    }
    SetPendingAttackTargetUnitIdForRollback(t)
    {
        this.Ek0 = t
    }
    ResetToInitialPosition()
    {
        this.UpdatePosition(this.uv0);
        this.SetRotator(this.e30);
        this.cv0.Set(0, 0, 0)
    }
    RestoreInitialStateForGameOver()
    {
        this.RestoreInitialStateWithStateChanged()
    }
    OnBeforeStandGridChanged(t, i)
    {
        t?.RemoveOccupiedUnitChangedListener(this.Yp0)
    }
    OnAfterStandGridChanged(t, i)
    {
        i && (i.AddOccupiedUnitChangedListener(this.Yp0); this.bk0(i.OccupiedUnitId))
    }
    OnStateChanged(t)
    {
        this.SwitchSceneItemStateByGameplayEntityState(t)
    }
    bk0(t)
    {
        t = t === WuWaGoDefine_1.INVALID_UNIT_ID ? void 0 : t;
        this.Ek0 !== t && (this.MarkRollbackDirty(); this.Ek0 = t)
    }
}
exports.WuWaGoGearTrapEntity = WuWaGoGearTrapEntity;
//# sourceMappingURL=WuWaGoGearTrapEntity.js.map
