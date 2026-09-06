"use strict";
var PathDrivenActorSpawnerComponent_1;
__decorate = this && this.__decorate || function (t, i, e, r)
{
    var s;
    h = arguments.length;
    n = h < 3 ? i : null === r ? r = Object.getOwnPropertyDescriptor(i, e) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, i, e, r);
    else
        for (var o = t.length - 1; 0 <= o; o--)(s = t[o]) && (n = (h < 3 ? s(n) : 3 < h ? s(i, e, n) : s(i, e)) || n);
    return 3 < h && n && Object.defineProperty(i, e, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PathDrivenActorSpawnerComponent = void 0;
const cpp_1 = require("cpp");
UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
Global_1 = require("../../../Global");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
PathDrivenActorRuntimeContext_1 = require("./PathDrivenActorRuntimeContext");
PathDrivenActorRuntimeController_1 = require("./PathDrivenActorRuntimeController");
PathDrivenActorTypes_1 = require("./PathDrivenActorTypes");
PathDrivenTrackRuntimeBuilder_1 = require("./PathDrivenTrackRuntimeBuilder");
let PathDrivenActorSpawnerComponent = PathDrivenActorSpawnerComponent_1 = class PathDrivenActorSpawnerComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.mBe = void 0;
        this.Lo = void 0;
        this.$8p = void 0;
        this.v7p = void 0;
        this.j8p = void 0;
        this.DJy = !1;
        this.AJy = !1;
        this.TJy = !1;
        this.y7p = ResourceSystem_1.ResourceSystem.InvalidId;
        this.S7p = 0;
        this.M7p = !1;
        this.ac = 0;
        this.E7p = !1;
        this.QOy = !1;
        this.I7p = void 0;
        this.T7p = new PathDrivenTrackRuntimeBuilder_1.PathDrivenTrackRuntimeBuilder;
        this.R7p = void 0;
        this.XOy = void 0;
        this.Uig = t =>
        {
            3 !== this.ac || (t = Math.max(t, 0) * MathUtils_1.MathUtils.MillisecondToSecond) <= 0 || this.R7p?.TickMoveComponents(t)
        };
        this.oFe = () =>
        {
            this.mBe?.IsInState(2) ? this.L7p() : this.w7p("[PathDrivenActorSpawnerComponent] StateInactive")
        };
        this.YOy = t =>
        {
            this.XOy = t
        };
        this.zOy = t =>
        {
            var i;
            e = this.XOy;
            t = (this.XOy = void 0, t.Actor);
            e && t?.IsValid() && void 0 !== (i = Global_1.Global.BaseCharacter?.GetEntityIdNoBlueprint()) && e.Attacker?.Id === i && this.R7p?.UnmarkActorStagnated(t, PathDrivenActorRuntimeContext_1.STAGNATION_SOURCE_ALL)
        }
    }
    static get Dependencies()
    {
        return [0, 150]
    }
    OnInitData(t)
    {
        t = t.GetParam(PathDrivenActorSpawnerComponent_1)?.[0];
        return this.Lo = t;
        this.$8p = this.Lo?.SpawnRule, !!this.Lo && !!this.$8p
    }
    OnStart()
    {
        return this.mBe = this.Entity.GetComponent(150);
        this.$8p?.Type !== IComponent_1.EPathDrivenActorSpawnType.IntervalSplineSpawn ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorSpawnerComponent] 不支持的生成规则类型", ["PbDataId";
this.b7p()], ["SpawnType";
this.$8p?.Type]), !1) : this.$8p.MoveMode.Type !== IComponent_1.EPathDrivenActorMoveType.Spline ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorSpawnerComponent] 当前仅支持样条运动模式", ["PbDataId";
this.b7p()], ["MoveType";
this.$8p.MoveMode.Type]), !1) : (this.TJy = !0 === this.$8p.MoveMode.IsChainedSpline; this.TJy && !0 === this.$8p.MoveMode.IsLoop ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorSpawnerComponent] 链式轨道暂不支持闭环循环", ["PbDataId";
this.b7p()], ["TrackCount";
this.$8p.MoveMode.SplineEntityIds.length]), !1) : (this.v7p = this.P7p(this.$8p.ActorBlueprintPath), !!this.v7p))
    }
    OnActivate()
    {
        EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this; this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange; this.oFe);
        this.JOy();
        this.mBe?.IsInState(0) || this.oFe()
    }
    OnEnable()
    {
        this.ZOy()
    }
    JOy()
    {
        var t = !!this.Entity.GetComponent(385);
        (this.eFy() || t) && (EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this; this.Entity, EventDefine_1.EEventName.OnSceneItemEntityHitAlways; this.YOy), EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this; this.Entity, EventDefine_1.EEventName.OnSceneItemEntityHitByHitActorData; this.zOy); this.eFy()) && !this.Entity.GetComponent(172) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorSpawnerComponent] 配置了凝滞初始处理但实体未配置HitComponent，击打解冻不会生效", ["PbDataId";
this.b7p()])
    }
    OnTick(t)
    {
        3 !== this.ac || (t = Math.max(t, 0) * MathUtils_1.MathUtils.MillisecondToSecond) <= 0 || this.R7p?.Tick(t)
    }
    OnDisable()
    {
        this.tFy()
    }
    OnEnd()
    {
        return EventSystem_1.EventSystem.RemoveAllTargetUseKey(this);
        this.tFy();
        this.U7p("[PathDrivenActorSpawnerComponent] OnEnd");
        this.A7p(), !0
    }
    OnClear()
    {
        return this.tFy();
        this.U7p("[PathDrivenActorSpawnerComponent] OnClear");
        this.A7p();
        this.Lo = void 0;
        this.$8p = void 0;
        this.v7p = void 0;
        this.j8p = void 0;
        this.DJy = !1;
        this.AJy = !1;
        this.TJy = !1;
        this.mBe = void 0, !(this.XOy = void 0)
    }
    L7p()
    {
        this.M7p = !0;
        3 === this.ac ? this.D7p() : this.x7p()
    }
    x7p()
    {
        this.M7p && this.mBe?.IsInState(2) && (this.j8p ? this.I7p?.TrackList.length ? (this.B7p(); this.R7p ? (this.ouu(3); this.R7p.SpawnBatch()) : (this.M7p = !1; this.ouu(0))) : this.k7p() : (this.ouu(1); this.q7p()))
    }
    k7p()
    {
        var t, i, e, r;
        2 !== this.ac && this.$8p && (this.G7p(); this.ouu(2); t = this.b7p(); i = this.$8p.MoveMode.SplineEntityIds; e = !0 === this.$8p.MoveMode.IsLoop; r = this.$8p.MoveMode.IsFollowSplineDir ?? !0; this.O7p(t, i, e, r))
    }
    async O7p(t, i, e, r)
    {
        let s = void 0;
        try
        {
            s = await this.T7p.BuildTrackSetAsync(this.Entity.Id, t, i, e, r; this.TJy)
        }
        catch
        {
            return Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorSpawnerComponent] 构建轨道时异常", ["PbDataId", t]), void(2 === this.ac && (this.M7p = !1; this.ouu(0)))
        }
        s ? 2 === this.ac && this.Entity?.Valid && this.M7p && this.mBe?.IsInState(2) ? (this.I7p = s; this.x7p()) : (s.Release(); 2 === this.ac && this.ouu(0)) : 2 === this.ac && (this.M7p = !1; this.ouu(0))
    }
    w7p(t)
    {
        (this.M7p || 0 !== this.ac || this.I7p || this.R7p) && this.U7p(t)
    }
    U7p(t)
    {
        this.M7p = !1;
        this.ouu(0);
        this.R7p?.ClearAllActors(t);
        this.R7p = void 0;
        this.T7p.CancelBuild();
        this.G7p()
    }
    ouu(t)
    {
        3 === (this.ac = t) ? this.D7p() : this.F7p()
    }
    G7p()
    {
        this.I7p?.Release();
        this.I7p = void 0
    }
    B7p()
    {
        !this.R7p && this.j8p && this.$8p && this.I7p?.TrackList.length && (this.R7p = new PathDrivenActorRuntimeController_1.PathDrivenActorRuntimeController(this.Entity; this.b7p(); this.j8p; this.$8p; this.I7p.TrackList; this.iFy(); this.TJy))
    }
    IsRunning()
    {
        return this.R7p?.IsRunning ?? !1
    }
    IsBatchSpawned()
    {
        return this.R7p?.IsBatchSpawned ?? !1
    }
    GetDetectableActors()
    {
        return this.R7p?.GetActiveActors() ?? []
    }
    OnActorsEnterField(t)
    {
        for (const i of t) this.R7p?.MarkActorStagnated(i, 2)
    }
    OnActorsLeaveField(t)
    {
        for (const i of t) this.R7p?.UnmarkActorStagnated(i, 2)
    }
    D7p()
    {
        var t;
        !this.E7p && this.AJy && (t = ControllerHolder_1.ControllerHolder.CharacterController.GetActorByEntity(this.Entity))?.IsValid() && (cpp_1.FKuroGameBudgetAllocatorInterface.AddAssistantActor(t); this.E7p = !0)
    }
    F7p()
    {
        var t;
        this.E7p && ((t = ControllerHolder_1.ControllerHolder.CharacterController.GetActorByEntity(this.Entity))?.IsValid() && cpp_1.FKuroGameBudgetAllocatorInterface.RemoveAssistantActor(t); this.E7p = !1)
    }
    ZOy()
    {
        this.QOy || this.Active && this.iFy() && (ControllerHolder_1.ControllerHolder.ComponentForceTickController.RegisterPreMoveTick(this; this.Uig); this.QOy = !0)
    }
    tFy()
    {
        this.QOy && (ControllerHolder_1.ControllerHolder.ComponentForceTickController.UnregisterPreMoveTick(this); this.QOy = !1)
    }
    iFy()
    {
        return this.DJy
    }
    P7p(i)
    {
        if (i)
        {
            let t = i;
            return t.endsWith("_C") || (t += "_C"), t
        }
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorSpawnerComponent] ActorBlueprintPath为空", ["PbDataId";
this.b7p()])
    }
    q7p()
    {
        if (!this.j8p && this.v7p && this.y7p === ResourceSystem_1.ResourceSystem.InvalidId)
        {
            const e = ++this.S7p;
            var t = ResourceSystem_1.ResourceSystem.LoadAsync(this.v7p, UE.Class; t =>
            {
                var i;
                e === this.S7p && (this.y7p = ResourceSystem_1.ResourceSystem.InvalidId; this.Entity?.Valid) && (t?.IsValid() ? (i = UE.KuroStaticLibrary.GetDefaultObject(t))?.IsA(UE.Actor.StaticClass()) ? (this.j8p = t; this.DJy = (t = i).ActorHasTag(FNameUtil_1.FNameUtil.GetDynamicFName(PathDrivenActorTypes_1.PATH_DRIVEN_BEHAVIOR_TAG_WATER_BOX)); this.AJy = t.ActorHasTag(FNameUtil_1.FNameUtil.GetDynamicFName(PathDrivenActorTypes_1.PATH_DRIVEN_BEHAVIOR_TAG_EXPLOSIVE_BARREL)); this.ZOy(); 3 === this.ac && this.D7p(); this.M7p && this.mBe?.IsInState(2) && this.x7p()) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorSpawnerComponent] 异步加载结果不是Actor类", ["PbDataId";
this.b7p()], ["ActorBlueprintPath";
this.$8p?.ActorBlueprintPath]); this.M7p = !1; this.ouu(0)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorSpawnerComponent] Actor类异步加载失败", ["PbDataId";
this.b7p()], ["ActorBlueprintPath";
this.$8p?.ActorBlueprintPath]); this.M7p = !1; this.ouu(0)))
            });
            t === ResourceSystem_1.ResourceSystem.InvalidId ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorSpawnerComponent] Actor类异步加载请求失败", ["PbDataId";
this.b7p()], ["ActorBlueprintPath";
this.$8p?.ActorBlueprintPath]); this.M7p = !1; this.ouu(0)) : this.y7p = t
        }
    }
    A7p()
    {
        this.y7p !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.y7p); this.y7p = ResourceSystem_1.ResourceSystem.InvalidId);
        this.S7p++;
        this.M7p = !1
    }
    b7p()
    {
        return this.Entity?.GetComponent(0)?.GetPbDataId()
    }
    eFy()
    {
        var t = this.$8p?.InitialSpawnConfig;
        return !(!t?.EnableInitialSpawn || !t.InitialSpawnHandles) && t.InitialSpawnHandles.some(t => t.HandleType === IComponent_1.EPathDrivenActorInitialSpawnHandleType.WaterBoxStagnation)
    }
};
PathDrivenActorSpawnerComponent = PathDrivenActorSpawnerComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(379)], PathDrivenActorSpawnerComponent);
exports.PathDrivenActorSpawnerComponent = PathDrivenActorSpawnerComponent;
//# sourceMappingURL=PathDrivenActorSpawnerComponent.js.map
