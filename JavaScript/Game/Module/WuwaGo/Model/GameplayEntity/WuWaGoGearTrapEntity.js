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
        this.Z$0 = void 0;
        this.hwe = void 0;
        this.VB0 = void 0;
        this.xsr = Vector_1.Vector.Create();
        this.xsr.DeepCopy(t.MoveDirection);
        this.cC = Vector_1.Vector.Create();
        this.cC.DeepCopy(t.Position);
        this.Z$0 = Vector_1.Vector.Create();
        this.Z$0.DeepCopy(t.Coordinate);
        this.hwe = Rotator_1.Rotator.Create();
        this.hwe.DeepCopy(t.Rotator);
        this.VB0 = t.PeekPendingAttackTargetUnitId()
    }
    Restore()
    {
        super.Restore();
        this.Entity.UpdatePosition(this.cC);
        this.Entity.SetCoordinate(this.Z$0);
        this.Entity.SetRotator(this.hwe);
        this.Entity.SetMoveDirection(this.xsr);
        this.Entity.SetPendingAttackTargetUnitIdForRollback(this.VB0)
    }
}
class WuWaGoGearTrapEntity extends WuWaGoGameplayEntityBase_1.WuWaGoGameplayEntityBase
{
    constructor(t, i, e, s)
    {
        super(IComponent_1.EWuWaGoEntityType.Gear, t, i, e);
        this.rv0 = [];
        this.ov0 = Vector_1.Vector.Create();
        this.vN0 = Rotator_1.Rotator.Create();
        this.nv0 = Vector_1.Vector.Create();
        this.n5t = Vector_1.Vector.Create();
        this.VB0 = void 0;
        this.Hp0 = (t, i, e) =>
        {
            this.QB0(e)
        };
        this.rv0 = [...s.GridEntityIds];
        this.ov0.DeepCopy(i);
        this.vN0.DeepCopy(e);
        this.n5t.DeepCopy(i)
    }
    get TrackEntityIds()
    {
        return this.rv0
    }
    get MoveDirection()
    {
        return this.nv0
    }
    get Position()
    {
        return this.n5t
    }
    get InitialCoordinate()
    {
        return this.ov0
    }
    Destroy()
    {
        this.VB0 = void 0;
        this.ResetToInitialPosition(), super.Destroy()
    }
    CaptureRollback()
    {
        return new GearTrapRollbackCapture(this)
    }
    SetMoveDirection(t)
    {
        this.MarkRollbackDirty();
        this.nv0.DeepCopy(t)
    }
    UpdateRotator(t)
    {
        this.SetRotator(t)
    }
    ReverseMoveDirection()
    {
        this.MarkRollbackDirty();
        this.nv0.Set(-this.nv0.X, -this.nv0.Y, -this.nv0.Z)
    }
    HasMoveDirection()
    {
        return !this.nv0.IsNearlyZero()
    }
    LogStay()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 18, "齿轮轨道中断，保持原地", ["coordinate";
this.n5t], ["direction";
this.nv0])
    }
    LogMove()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 18, "齿轮移动", ["coordinate";
this.n5t], ["direction";
this.nv0])
    }
    UpdatePosition(t)
    {
        this.MarkRollbackDirty();
        this.n5t.DeepCopy(t);
        this.SetCoordinate(t)
    }
    ConsumePendingAttackTargetUnitId()
    {
        var t = this.VB0;
        return this.MarkRollbackDirty();
        this.VB0 = void 0, t
    }
    PeekPendingAttackTargetUnitId()
    {
        return this.VB0
    }
    SetPendingAttackTargetUnitIdForRollback(t)
    {
        this.VB0 = t
    }
    ResetToInitialPosition()
    {
        this.UpdatePosition(this.ov0);
        this.SetRotator(this.vN0);
        this.nv0.Set(0, 0, 0)
    }
    RestoreInitialStateForGameOver()
    {
        this.RestoreInitialStateWithStateChanged()
    }
    OnBeforeStandGridChanged(t, i)
    {
        t?.RemoveOccupiedUnitChangedListener(this.Hp0)
    }
    OnAfterStandGridChanged(t, i)
    {
        i && (i.AddOccupiedUnitChangedListener(this.Hp0); this.QB0(i.OccupiedUnitId))
    }
    OnStateChanged(t)
    {
        this.SwitchSceneItemStateByGameplayEntityState(t)
    }
    QB0(t)
    {
        t = t === WuWaGoDefine_1.INVALID_UNIT_ID ? void 0 : t;
        this.VB0 !== t && (this.MarkRollbackDirty(); this.VB0 = t)
    }
}
exports.WuWaGoGearTrapEntity = WuWaGoGearTrapEntity;
//# sourceMappingURL=WuWaGoGearTrapEntity.js.map
