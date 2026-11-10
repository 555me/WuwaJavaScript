"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.IdlePerformModel = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
Time_1 = require("../../../Core/Common/Time");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Macro_1 = require("../../../Core/Preprocessor/Macro");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../Common/TimeUtil");
GlobalData_1 = require("../../GlobalData");
ModelManager_1 = require("../../Manager/ModelManager");
ColorUtils_1 = require("../../Utils/ColorUtils");
GAZE_DEBUG_CONE_SIDES = 24;
GAZE_DEBUG_DURATION = 0;
GAZE_DEBUG_THICKNESS = 2;
REVERSE_DIRECTION_SCALE = -1;
class IdleGazeAwarenessData
{
    constructor(t, e, i, s, r, h)
    {
        this.EntityId = 0;
        this.AwarenessAngle = 0;
        this.AwarenessDistance = 0;
        this.AwarenessHeight = 0;
        this.PlayerGazeAngle = 0;
        this.EnableDebugDraw = !1;
        this.TotalPlayerGazeTime = 0;
        this.TempVector1 = Vector_1.Vector.Create();
        this.TempVector2 = Vector_1.Vector.Create();
        this.TempVector3 = Vector_1.Vector.Create();
        this.EntityId = t;
        this.AwarenessAngle = e;
        this.AwarenessDistance = i;
        this.AwarenessHeight = s;
        this.PlayerGazeAngle = r;
        this.EnableDebugDraw = h;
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
        let i = Math.atan2(e.Y, e.X) - t;
        return i > Math.PI ? i -= 2 * Math.PI : i < -Math.PI && (i += 2 * Math.PI), i * MathUtils_1.MathUtils.RadToDeg
    }
    CheckPlayerGazeTime(t)
    {
        return this.TotalPlayerGazeTime >= t
    }
    Tick(t)
    {
        this.EnableDebugDraw;
        this.GazeAwarenessCheck() ? this.TotalPlayerGazeTime += t : this.TotalPlayerGazeTime = 0
    }
}
class AiNoMoveData
{
    constructor(t)
    {
        this.EntityId = 0;
        this.Wnr = Vector_1.Vector.Create();
        this.qHr = Rotator_1.Rotator.Create();
        this.JGy = 0;
        this.NTM = 0;
        this.EntityId = t;
        this.JGy = ModelManager_1.ModelManager.GameModeModel.IsMulti ? TimeUtil_1.TimeUtil.GetServerTimeStamp() : Time_1.Time.WorldTime
    }
    Tick()
    {
        var t = EntitySystem_1.EntitySystem.Get(this.EntityId);
        e = t?.GetComponent(1);
        return !!(t && e && e.Valid) && (!this.VTM(t) && e.ActorLocationProxy.Equals(this.Wnr) && e.ActorRotationProxy.Equals(this.qHr) || (this.JGy = this.N8r()); this.Wnr.DeepCopy(e.ActorLocationProxy); this.qHr.DeepCopy(e.ActorRotationProxy), !0)
    }
    UpdateResetConditionMask(t)
    {
        0 !== (this.NTM = t) && (t = EntitySystem_1.EntitySystem.Get(this.EntityId)) && this.VTM(t) && this.ResetTime()
    }
    VTM(t)
    {
        if (0 != (1 & this.NTM) && t.GetComponent(102)?.IsSitOnChairTaskRunning) return !0;
        return !1
    }
    ResetTime()
    {
        this.JGy = this.N8r()
    }
    N8r()
    {
        return ModelManager_1.ModelManager.GameModeModel.IsMulti ? TimeUtil_1.TimeUtil.GetServerTimeStamp() : Time_1.Time.WorldTime
    }
    GetNoMoveTime()
    {
        return this.N8r() - this.JGy
    }
}
class AiSearchWanderPointData
{
    constructor()
    {
        this.SearchedWanderPointIdSet = new Set
    }
    AddSearchedWanderPointId(t)
    {
        this.SearchedWanderPointIdSet.add(t)
    }
    ClearSearchedWanderPointIdSet()
    {
        this.SearchedWanderPointIdSet.clear()
    }
    HasSearchedWanderPointId(t)
    {
        return this.SearchedWanderPointIdSet.has(t)
    }
}
class IdlePerformModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.SEy = 0;
        this.MEy = new Map;
        this.ZGy = new Map;
        this.MoS = new Map
    }
    AccumulateIdleTime(t)
    {
        t <= 0 || (this.SEy += t)
    }
    ResetIdleTime()
    {
        this.SEy = 0
    }
    GetIdleTime()
    {
        return this.SEy
    }
    IsIdle()
    {
        return 0 < this.SEy
    }
    OnInit()
    {
        return this.SEy = 0;
        this.MEy.clear();
        this.ZGy.clear();
        this.MoS.clear(), !0
    }
    OnClear()
    {
        return this.SEy = 0;
        this.MEy.clear();
        this.ZGy.clear();
        this.MoS.clear(), !0
    }
    OnTick(t)
    {
        t <= 0 || (this.AccumulateIdleTime(t); this.AccumulatePlayerGazeTime(t); this.TickAiNoMoveData(); this.TickAiSearchWanderPointData())
    }
    StartGazeAwarenessCheckByEntityId(t, e, i, s, r; h = !1)
    {
        this.MEy.has(t) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 106, `[IdlePerform] 已经存在 EntityId=${t} 的注视感知数据，无法重复添加`) : (e = new IdleGazeAwarenessData(t, e, i, s, r, h); this.MEy.set(t, e))
    }
    StopGazeAwarenessCheckByEntityId(t)
    {
        this.MEy.has(t) ? this.MEy.delete(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 106, `[IdlePerform] 不存在 EntityId=${t} 的注视感知数据，无法移除`)
    }
    CheckGazeAwarenessByEntityId(t, e)
    {
        var i = this.MEy.get(t);
        return i ? i.CheckPlayerGazeTime(e) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 106, `[IdlePerform] 不存在 EntityId=${t} 的注视感知数据，无法检查`), !1)
    }
    AccumulatePlayerGazeTime(t)
    {
        if (!(t <= 0))
            for (const e of this.MEy.values()) e.Tick(t)
    }
    TickAiNoMoveData()
    {
        for (const t of this.ZGy.values()) t.Tick() || this.ZGy.delete(t.EntityId)
    }
    GetOrCreateAiNoMoveData(t)
    {
        let e = this.ZGy.get(t);
        return e || (e = new AiNoMoveData(t); this.ZGy.set(t, e), e.Tick()), e
    }
    ResetAiNoMoveTime(t)
    {
        var e = this.ZGy.get(t);
        e ? e.ResetTime() : Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 106, "[IdlePerform] AI无移动数据，无法重置", ["EntityId", t])
    }
    CheckAiNoMoveTime(t, e; i = 0)
    {
        t = this.GetOrCreateAiNoMoveData(t);
        return t.UpdateResetConditionMask(i);
        t.GetNoMoveTime() >= e
    }
    TickAiSearchWanderPointData()
    {
        for (const e of this.MoS.keys())
        {
            var t = EntitySystem_1.EntitySystem.Get(e);
            t && t.Valid || (this.MoS.delete(e), Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 106, "[IdlePerform] AI搜索漫游点数据，实体已失效，移除数据", ["EntityId", e]))
        }
    }
    AddAiSearchedWanderPointId(t, e)
    {
        let i = this.MoS.get(t);
        i || (i = new AiSearchWanderPointData; this.MoS.set(t, i)), i.AddSearchedWanderPointId(e)
    }
    ClearAiSearchedWanderPointIdSet(t)
    {
        t = this.MoS.get(t);
        t && t.ClearSearchedWanderPointIdSet()
    }
    HasAiSearchedWanderPointId(t, e)
    {
        t = this.MoS.get(t);
        return !!t && t.HasSearchedWanderPointId(e)
    }
}
exports.IdlePerformModel = IdlePerformModel;
//# sourceMappingURL=IdlePerformModel.js.map
