"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoMovableFloorEntity = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
WuWaGoUtil_1 = require("../../WuWaGoUtil");
WuWaGoGameplayEntityBase_1 = require("./WuWaGoGameplayEntityBase");
class MovableFloorRollbackCapture extends WuWaGoGameplayEntityBase_1.GameplayEntityRollbackCapture
{
    constructor(t)
    {
        super(t);
        this.gv0 = 0;
        this.NW0 = void 0;
        this.gv0 = t.StateIndex;
        this.NW0 = Vector_1.Vector.Create();
        this.NW0.DeepCopy(t.Coordinate)
    }
    Restore()
    {
        super.Restore();
        this.Entity.RestoreMoveStateForRollback(this.gv0);
        this.Entity.SetCoordinate(this.NW0)
    }
}
class WuWaGoMovableFloorEntity extends WuWaGoGameplayEntityBase_1.WuWaGoGameplayEntityBase
{
    constructor(t, i, e, s)
    {
        super(IComponent_1.EWuWaGoEntityType.MovableFloor, t, i, e);
        this.MoveData = [];
        this.dv0 = [];
        this.mv0 = 0;
        this.gv0 = 0;
        this.fv0 = !1;
        this.Cv0 = 0;
        this.MoveData = s.MoveData ?? []
    }
    get StateIndex()
    {
        return this.gv0
    }
    get NeedMove()
    {
        return this.fv0
    }
    get TargetIndex()
    {
        return this.Cv0
    }
    InitializeMoveCoordinates(t)
    {
        this.pv0(t)
    }
    Unlock()
    {
        super.Unlock();
        this.mv0 = this.vv0(this.State);
        this.gv0 = this.mv0;
        this.Cv0 = this.gv0;
        this.fv0 = !1
    }
    Destroy()
    {
        this.ResetToInitialState(), super.Destroy()
    }
    CaptureRollback()
    {
        return new MovableFloorRollbackCapture(this)
    }
    RestoreMoveStateForRollback(t)
    {
        this.gv0 = t;
        this.Cv0 = t;
        this.fv0 = !1
    }
    RequestMove(i)
    {
        var t = this.MoveData.findIndex(t => t.EntityState === i);
        t < 0 || t === this.gv0 || (this.MarkRollbackDirty(); this.Cv0 = t; this.fv0 = !0)
    }
    FinishMove()
    {
        this.gv0 === this.Cv0 && !this.fv0 || (this.MarkRollbackDirty(); this.gv0 = this.Cv0; this.fv0 = !1)
    }
    CancelPendingMove()
    {
        this.Cv0 === this.gv0 && !this.fv0 || (this.MarkRollbackDirty(); this.Cv0 = this.gv0; this.fv0 = !1; this.SetStateSilently(this.S20(this.gv0)))
    }
    GetTargetPositionConfig()
    {
        return this.MoveData[this.Cv0]
    }
    GetTargetCoordinate()
    {
        return this.dv0[this.Cv0]
    }
    GetCurrentPositionConfig()
    {
        return this.MoveData[this.gv0]
    }
    GetCurrentCoordinate()
    {
        return this.dv0[this.gv0]
    }
    GetInitialCoordinate()
    {
        return this.dv0[this.mv0]
    }
    ResetToInitialState()
    {
        this.gv0 = this.mv0;
        this.Cv0 = this.mv0;
        this.fv0 = !1;
        var t = this.GetInitialCoordinate();
        t && this.SetCoordinate(t)
    }
    OnStateChanged(t)
    {
        "关卡.Common.状态.封锁" !== t && "关卡.Common.状态.完成" !== t && this.RequestMove(t)
    }
    S20(t)
    {
        return this.MoveData[t]?.EntityState ?? this.State
    }
    vv0(i)
    {
        var t;
        return "关卡.Common.状态.封锁" !== i && "关卡.Common.状态.完成" !== i && 0 <= (t = this.MoveData.findIndex(t => t.EntityState === i)) ? t : 0
    }
    pv0(i)
    {
        for (let t = this.dv0.length = 0; t < this.MoveData.length; t++)
        {
            var e = this.MoveData[t];
            e = Vector_1.Vector.Create(e.GridPos.X ?? 0, e.GridPos.Y ?? 0, e.GridPos.Z ?? 0);
            s = Vector_1.Vector.Create();
            void 0 === WuWaGoUtil_1.WuWaGoUtil.ConvertWorldPositionToGridCoordinate(i, e, s) && Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "移动板状态坐标不合法，无法推断Shape", ["pbDataId";
this.EntityPbDataId], ["stateIndex", t], ["worldPosition", e.ToString()]);
            this.dv0.push(s)
        }
    }
}
exports.WuWaGoMovableFloorEntity = WuWaGoMovableFloorEntity;
//# sourceMappingURL=WuWaGoMovableFloorEntity.js.map
