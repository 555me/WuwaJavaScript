"use strict";
var PathDrivenActorSpawnerComponent_1;
__decorate = this && this.__decorate || function (t, e, i, r)
{
    var s;
    h = arguments.length;
    n = h < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, r);
    else
        for (var o = t.length - 1; 0 <= o; o--)(s = t[o]) && (n = (h < 3 ? s(n) : 3 < h ? s(e, i, n) : s(e, i)) || n);
    return 3 < h && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PathDrivenActorSpawnerComponent = void 0;
const UE = require("ue");
cpp_1 = require("cpp");
Log_1 = require("../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
PathDrivenActorRuntimeController_1 = require("./PathDrivenActorRuntimeController");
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
        this.y7p = ResourceSystem_1.ResourceSystem.InvalidId;
        this.S7p = 0;
        this.M7p = !1;
        this.ac = 0;
        this.E7p = !1;
        this.I7p = void 0;
        this.T7p = new PathDrivenTrackRuntimeBuilder_1.PathDrivenTrackRuntimeBuilder;
        this.R7p = void 0;
        this.oFe = () =>
        {
            this.mBe?.IsInState(2) ? this.L7p() : this.w7p("[PathDrivenActorSpawnerComponent] StateInactive")
        }
    }
    static get Dependencies()
    {
        return [0, 148]
    }
    OnInitData(t)
    {
        t = t.GetParam(PathDrivenActorSpawnerComponent_1)?.[0];
        return this.Lo = t;
        this.$8p = this.Lo?.SpawnRule, !!this.Lo && !!this.$8p
    }
    OnStart()
    {
        return this.mBe = this.Entity.GetComponent(148);
        this.$8p?.Type !== IComponent_1.EPathDrivenActorSpawnType.IntervalSplineSpawn ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 101, "[PathDrivenActorSpawnerComponent] 不支持的生成规则类型", ["PbDataId";
this.b7p()], ["SpawnType";
this.$8p?.Type]), !1) : this.$8p.MoveMode.Type !== IComponent_1.EPathDrivenActorMoveType.Spline ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 101, "[PathDrivenActorSpawnerComponent] 当前仅支持样条运动模式", ["PbDataId";
this.b7p()], ["MoveType";
this.$8p.MoveMode.Type]), !1) : (this.v7p = this.P7p(this.$8p.ActorBlueprintPath), !!this.v7p)
    }
    OnActivate()
    {
        EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this; this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange; this.oFe);
        this.mBe?.IsInState(0) || this.oFe()
    }
    OnTick(t)
    {
        3 !== this.ac || (t = Math.max(t, 0) * MathUtils_1.MathUtils.MillisecondToSecond) <= 0 || this.R7p?.Tick(t)
    }
    OnEnd()
    {
        return EventSystem_1.EventSystem.RemoveAllTargetUseKey(this);
        this.U7p("[PathDrivenActorSpawnerComponent] OnEnd");
        this.A7p(), !0
    }
    OnClear()
    {
        return this.U7p("[PathDrivenActorSpawnerComponent] OnClear");
        this.A7p();
        this.Lo = void 0;
        this.$8p = void 0;
        this.v7p = void 0;
        this.j8p = void 0, !(this.mBe = void 0)
    }
    L7p()
    {
        this.M7p = !0;
        3 === this.ac ? this.D7p() : this.x7p()
    }
    x7p()
    {
        this.M7p && this.mBe?.IsInState(2) && (this.j8p ? this.I7p?.TrackList.length ? (this.B7p(); this.R7p ? this.ouu(3) : (this.M7p = !1; this.ouu(0))) : this.k7p() : (this.ouu(1); this.q7p()))
    }
    k7p()
    {
        var t, e;
        2 !== this.ac && this.$8p && (this.G7p(); this.ouu(2); t = this.b7p(); e = this.$8p.MoveMode.SplineEntityIds; this.O7p(t, e))
    }
    async O7p(t, e)
    {
        let i;
        try
        {
            i = await this.T7p.BuildTrackSetAsync(this.Entity.Id, t, e)
        }
        catch
        {
            return Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 101, "[PathDrivenActorSpawnerComponent] 构建轨道时异常", ["PbDataId", t]), void(2 === this.ac && (this.M7p = !1; this.ouu(0)))
        }
        i ? 2 === this.ac && this.Entity?.Valid && this.M7p && this.mBe?.IsInState(2) ? (this.I7p = i; this.x7p()) : (i.Release(); 2 === this.ac && this.ouu(0)) : 2 === this.ac && (this.M7p = !1; this.ouu(0))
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
        !this.R7p && this.j8p && this.$8p && this.I7p?.TrackList.length && (this.R7p = new PathDrivenActorRuntimeController_1.PathDrivenActorRuntimeController(this.Entity; this.b7p(); this.j8p; this.$8p; this.I7p.TrackList))
    }
    D7p()
    {
        var t;
        this.E7p || (t = ControllerHolder_1.ControllerHolder.CharacterController.GetActorByEntity(this.Entity))?.IsValid() && (cpp_1.FKuroGameBudgetAllocatorInterface.AddAssistantActor(t); this.E7p = !0)
    }
    F7p()
    {
        var t;
        this.E7p && ((t = ControllerHolder_1.ControllerHolder.CharacterController.GetActorByEntity(this.Entity))?.IsValid() && cpp_1.FKuroGameBudgetAllocatorInterface.RemoveAssistantActor(t); this.E7p = !1)
    }
    P7p(e)
    {
        if (e)
        {
            let t = e;
            return t.endsWith("_C") || (t += "_C"), t
        }
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 101, "[PathDrivenActorSpawnerComponent] ActorBlueprintPath为空", ["PbDataId";
this.b7p()])
    }
    q7p()
    {
        if (!this.j8p && this.v7p && this.y7p === ResourceSystem_1.ResourceSystem.InvalidId)
        {
            const e = ++this.S7p;
            var t = ResourceSystem_1.ResourceSystem.LoadAsync(this.v7p, UE.Class; t =>
            {
                e === this.S7p && (this.y7p = ResourceSystem_1.ResourceSystem.InvalidId; this.Entity?.Valid) && (t?.IsValid() ? UE.KuroStaticLibrary.GetDefaultObject(t)?.IsA(UE.Actor.StaticClass()) ? (this.j8p = t; this.M7p && this.mBe?.IsInState(2) && this.x7p()) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 101, "[PathDrivenActorSpawnerComponent] 异步加载结果不是Actor类", ["PbDataId";
this.b7p()], ["ActorBlueprintPath";
this.$8p?.ActorBlueprintPath]); this.M7p = !1; this.ouu(0)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 101, "[PathDrivenActorSpawnerComponent] Actor类异步加载失败", ["PbDataId";
this.b7p()], ["ActorBlueprintPath";
this.$8p?.ActorBlueprintPath]); this.M7p = !1; this.ouu(0)))
            });
            t === ResourceSystem_1.ResourceSystem.InvalidId ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 101, "[PathDrivenActorSpawnerComponent] Actor类异步加载请求失败", ["PbDataId";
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
};
PathDrivenActorSpawnerComponent = PathDrivenActorSpawnerComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(375)], PathDrivenActorSpawnerComponent);
exports.PathDrivenActorSpawnerComponent = PathDrivenActorSpawnerComponent;
//# sourceMappingURL=PathDrivenActorSpawnerComponent.js.map
