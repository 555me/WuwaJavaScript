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
        this.hv0 = 0;
        this.Z$0 = void 0;
        this.hv0 = t.StateIndex;
        this.Z$0 = Vector_1.Vector.Create();
        this.Z$0.DeepCopy(t.Coordinate)
    }
    Restore()
    {
        super.Restore();
        this.Entity.RestoreMoveStateForRollback(this.hv0);
        this.Entity.SetCoordinate(this.Z$0)
    }
}
class WuWaGoMovableFloorEntity extends WuWaGoGameplayEntityBase_1.WuWaGoGameplayEntityBase
{
    constructor(t, i, e, s)
    {
        super(IComponent_1.EWuWaGoEntityType.MovableFloor, t, i, e);
        this.MoveData = [];
        this.sv0 = [];
        this.av0 = 0;
        this.hv0 = 0;
        this.lv0 = !1;
        this._v0 = 0;
        this.MoveData = s.MoveData ?? []
    }
    get StateIndex()
    {
        return this.hv0
    }
    get NeedMove()
    {
        return this.lv0
    }
    get TargetIndex()
    {
        return this._v0
    }
    InitializeMoveCoordinates(t)
    {
        this.uv0(t)
    }
    Unlock()
    {
        super.Unlock();
        this.av0 = this.cv0(this.State);
        this.hv0 = this.av0;
        this._v0 = this.hv0;
        this.lv0 = !1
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
        this.hv0 = t;
        this._v0 = t;
        this.lv0 = !1
    }
    RequestMove(i)
    {
        var t = this.MoveData.findIndex(t => t.EntityState === i);
        t < 0 || t === this.hv0 || (this.MarkRollbackDirty(); this._v0 = t; this.lv0 = !0)
    }
    FinishMove()
    {
        this.hv0 === this._v0 && !this.lv0 || (this.MarkRollbackDirty(); this.hv0 = this._v0; this.lv0 = !1)
    }
    CancelPendingMove()
    {
        this._v0 === this.hv0 && !this.lv0 || (this.MarkRollbackDirty(); this._v0 = this.hv0; this.lv0 = !1; this.SetStateSilently(this.Fk0(this.hv0)))
    }
    GetTargetPositionConfig()
    {
        return this.MoveData[this._v0]
    }
    GetTargetCoordinate()
    {
        return this.sv0[this._v0]
    }
    GetCurrentPositionConfig()
    {
        return this.MoveData[this.hv0]
    }
    GetCurrentCoordinate()
    {
        return this.sv0[this.hv0]
    }
    GetInitialCoordinate()
    {
        return this.sv0[this.av0]
    }
    ResetToInitialState()
    {
        this.hv0 = this.av0;
        this._v0 = this.av0;
        this.lv0 = !1;
        var t = this.GetInitialCoordinate();
        t && this.SetCoordinate(t)
    }
    OnStateChanged(t)
    {
        "关卡.Common.状态.封锁" !== t && "关卡.Common.状态.完成" !== t && this.RequestMove(t)
    }
    Fk0(t)
    {
        return this.MoveData[t]?.EntityState ?? this.State
    }
    cv0(i)
    {
        var t;
        return "关卡.Common.状态.封锁" !== i && "关卡.Common.状态.完成" !== i && 0 <= (t = this.MoveData.findIndex(t => t.EntityState === i)) ? t : 0
    }
    uv0(i)
    {
        for (let t = this.sv0.length = 0; t < this.MoveData.length; t++)
        {
            var e = this.MoveData[t];
            e = Vector_1.Vector.Create(e.GridPos.X ?? 0, e.GridPos.Y ?? 0, e.GridPos.Z ?? 0);
            s = Vector_1.Vector.Create();
            void 0 === WuWaGoUtil_1.WuWaGoUtil.ConvertWorldPositionToGridCoordinate(i, e, s) && Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "移动板状态坐标不合法，无法推断Shape", ["pbDataId";
this.EntityPbDataId], ["stateIndex", t], ["worldPosition", e.ToString()]);
            this.sv0.push(s)
        }
    }
}
exports.WuWaGoMovableFloorEntity = WuWaGoMovableFloorEntity;
//# sourceMappingURL=WuWaGoMovableFloorEntity.js.map
