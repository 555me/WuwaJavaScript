"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.IdlePerformModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../Manager/ModelManager");
class IdleGazeAwarenessData
{
    constructor(t, e, s, i, r)
    {
        this.EntityId = 0;
        this.AwarenessAngle = 0;
        this.AwarenessDistance = 0;
        this.AwarenessHeight = 0;
        this.PlayerGazeAngle = 0;
        this.TotalPlayerGazeTime = 0;
        this.TempVector1 = Vector_1.Vector.Create();
        this.TempVector2 = Vector_1.Vector.Create();
        this.TempVector3 = Vector_1.Vector.Create();
        this.EntityId = t;
        this.AwarenessAngle = e;
        this.AwarenessDistance = s;
        this.AwarenessHeight = i;
        this.PlayerGazeAngle = r;
        this.TotalPlayerGazeTime = 0
    }
    Reset()
    {
        this.TotalPlayerGazeTime = 0
    }
    GazeAwarenessCheck()
    {
        var t = EntitySystem_1.EntitySystem.Get(this.EntityId)?.GetComponent(1);
        if (!t || !t.Valid) return !1;
        var e = (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(3);
        if (!e || !e.Valid) return !1;
        if (this.TempVector1.DeepCopy(t.ActorLocationProxy); this.TempVector2.DeepCopy(e?.ActorLocationProxy); this.TempVector1.Subtraction(this.TempVector2; this.TempVector3); this.TempVector3.SizeSquared2D() > this.AwarenessDistance * this.AwarenessDistance) return !1;
        if (Math.abs(this.TempVector3.Z) > this.AwarenessHeight) return !1;
        this.TempVector1.DeepCopy(t.ActorForwardProxy);
        t = this.GetYawAngleDelta(this.TempVector1; this.TempVector3);
        if (Math.abs(t) > .5 * this.AwarenessAngle) return !1;
        this.TempVector2.DeepCopy(e?.ActorForwardProxy);
        t = this.GetYawAngleDelta(this.TempVector2; this.TempVector3);
        return !(Math.abs(t) > .5 * this.PlayerGazeAngle)
    }
    GetYawAngleDelta(t, e)
    {
        t = Math.atan2(t.Y, t.X);
        let s = Math.atan2(e.Y, e.X) - t;
        return s > Math.PI ? s -= 2 * Math.PI : s < -Math.PI && (s += 2 * Math.PI), s * MathUtils_1.MathUtils.RadToDeg
    }
    CheckPlayerGazeTime(t)
    {
        return this.TotalPlayerGazeTime >= t
    }
    Tick(t)
    {
        this.GazeAwarenessCheck() ? this.TotalPlayerGazeTime += t : this.TotalPlayerGazeTime = 0
    }
}
class IdlePerformModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Ezv = 0;
        this.Izv = new Map
    }
    AccumulateIdleTime(t)
    {
        t <= 0 || (this.Ezv += t)
    }
    ResetIdleTime()
    {
        this.Ezv = 0
    }
    GetIdleTime()
    {
        return this.Ezv
    }
    IsIdle()
    {
        return 0 < this.Ezv
    }
    OnInit()
    {
        return this.Ezv = 0;
        this.Izv.clear(), !0
    }
    OnClear()
    {
        return this.Ezv = 0;
        this.Izv.clear(), !0
    }
    OnTick(t)
    {
        t <= 0 || (this.AccumulateIdleTime(t); this.AccumulatePlayerGazeTime(t))
    }
    StartGazeAwarenessCheckByEntityId(t, e, s, i, r)
    {
        this.Izv.has(t) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 105, `[IdlePerform] 已经存在 EntityId=${t} 的注视感知数据，无法重复添加`) : (e = new IdleGazeAwarenessData(t, e, s, i, r); this.Izv.set(t, e))
    }
    StopGazeAwarenessCheckByEntityId(t)
    {
        this.Izv.has(t) ? this.Izv.delete(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 105, `[IdlePerform] 不存在 EntityId=${t} 的注视感知数据，无法移除`)
    }
    CheckGazeAwarenessByEntityId(t, e)
    {
        var s = this.Izv.get(t);
        return s ? s.CheckPlayerGazeTime(e) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 105, `[IdlePerform] 不存在 EntityId=${t} 的注视感知数据，无法检查`), !1)
    }
    AccumulatePlayerGazeTime(t)
    {
        if (!(t <= 0))
            for (const e of this.Izv.values()) e.Tick(t)
    }
}
exports.IdlePerformModel = IdlePerformModel;
//# sourceMappingURL=IdlePerformModel.js.map
