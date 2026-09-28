"use strict";
var SceneItemGraphEffectComponent_1;
__decorate = this && this.__decorate || function (e, t, n, r)
{
    var o;
    i = arguments.length;
    a = i < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, n) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, n, r);
    else
        for (var f = e.length - 1; 0 <= f; f--)(o = e[f]) && (a = (i < 3 ? o(a) : 3 < i ? o(t, n, a) : o(t, n)) || a);
    return 3 < i && a && Object.defineProperty(t, n, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemGraphEffectComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
GraphEulerStroke_1 = require("../../../../../Core/Container/GraphEulerStroke");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
EffectSystem_1 = require("../../../../Effect/EffectSystem");
GlobalData_1 = require("../../../../GlobalData");
GameSplineUtils_1 = require("../../../../LevelGamePlay/Common/GameSplineUtils");
ModelManager_1 = require("../../../../Manager/ModelManager");
WaitEntityTask_1 = require("../../../../World/Define/WaitEntityTask");
SceneItemGraphDefine_1 = require("../Define/SceneItemGraphDefine");
let SceneItemGraphEffectComponent = SceneItemGraphEffectComponent_1 = class SceneItemGraphEffectComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Lo = void 0;
        this.c5y = void 0;
        this.d5y = void 0;
        this.yNy = !1;
        this.m5y = e =>
        {
            var t;
            this.c5y = void 0, e && this.Valid && this.Lo && ((e = (ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.Lo.Graph3dEntityId)?.Entity?.GetComponent(386))?.GetGraph()) ? (t = SceneItemGraphDefine_1.graph3dEffectPathMap[this.Lo.EffectType.Type]) ? (this.d5y = SceneItemGraphEffectComponent_1.g5y(e, t; this.Entity.Id); 3 === this.d5y.Mode ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 73, "[SceneItemGraphEffectComponent]图分解Spline失败", ["EntityId";
this.Entity.Id], ["Graph3dEntityId";
this.Lo.Graph3dEntityId]); this.d5y = void 0) : this.f5y()) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 73, "[SceneItemGraphEffectComponent]未配置特效路径映射", ["EffectType";
this.Lo.EffectType.Type]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 73, "[SceneItemGraphEffectComponent]未找到图数据", ["EntityId";
this.Entity.Id], ["Graph3dEntityId";
this.Lo.Graph3dEntityId]))
        };
        this.fky = (e, t) =>
        {
            e === SceneItemGraphDefine_1.SCENE_ITEM_GRAPH_EFFECT_DEBUG_KEY && this.f5y()
        }
    }
    OnInitData(e)
    {
        var t = (this.Entity?.GetComponent(0))?.GetPbEntityInitData();
        return !!t && ((t = (0, IComponent_1.getComponent)(t.ComponentsData, "Graph3dEffectComponent")) ? (this.Lo = t, !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 73, "[SceneItemGraphEffectComponent]未配置Graph3dEffect", ["EntityId";
this.Entity.Id]), !1))
    }
    OnStart()
    {
        return this.Lo && (this.c5y = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("[SceneItemGraphEffectComponent] 等待3D图实体创建"; this.Lo.Graph3dEntityId; this.m5y, 6e4, !1, !0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeModuleDebugLevel; this.fky)), !0
    }
    OnEnd()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeModuleDebugLevel; this.fky);
        this.c5y && (this.c5y.Cancel(); this.c5y = void 0);
        this.C5y();
        this.p5y(), !0
    }
    OnClear()
    {
        return !(this.Lo = void 0)
    }
    f5y()
    {
        4 <= (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(SceneItemGraphDefine_1.SCENE_ITEM_GRAPH_EFFECT_DEBUG_KEY) ?? 0) ? !this.yNy && this.d5y && (GameSplineUtils_1.GameSplineUtils.DebugDrawSplines(this.d5y.SplineComponents, SceneItemGraphDefine_1.SCENE_ITEM_GRAPH_EFFECT_DEBUG_KEY); this.yNy = !0) : this.C5y()
    }
    C5y()
    {
        var e;
        this.yNy && (this.yNy = !1; e = GlobalData_1.GlobalData.World) && (UE.KismetSystemLibrary.FlushPersistentDebugLines(e), UE.KismetSystemLibrary.FlushDebugStrings(e))
    }
    p5y()
    {
        this.d5y && (EffectSystem_1.EffectSystem.IsValid(this.d5y.EffectHandle) && EffectSystem_1.EffectSystem.StopEffectById(this.d5y.EffectHandle, "[SceneItemGraphEffectComponent.ClearBuildResult]", !0); this.d5y.Actor?.IsValid() && this.d5y.Actor.K2_DestroyActor(); this.d5y = void 0)
    }
    static g5y(e, t, n)
    {
        var r;
        return 0 === e.EdgeCount ? SceneItemGraphEffectComponent_1.v5y() : void 0 !== (r = GraphEulerStroke_1.GraphEulerStroke.TryGetSingleStroke(e)) && 2 <= r.length ? SceneItemGraphEffectComponent_1.y5y(e, [r], 0, t, n) : 0 < (r = GraphEulerStroke_1.GraphEulerStroke.DecomposeToStrokes(e)).length ? SceneItemGraphEffectComponent_1.y5y(e, r, 1, t, n) : 0 < (r = GraphEulerStroke_1.GraphEulerStroke.SplitToEdges(e)).length ? SceneItemGraphEffectComponent_1.y5y(e, r, 2, t, n) : SceneItemGraphEffectComponent_1.v5y()
    }
    static y5y(e, t, n, r, o)
    {
        var i = SceneItemGraphEffectComponent_1.S5y(e, t);
        if (!i) return SceneItemGraphEffectComponent_1.v5y();
        var a = GameSplineUtils_1.GameSplineUtils.SpawnSplineHostActor(i.ToUeVector(), "SceneItemGraphEffectComponentHostActor_" + o);
        if (!a) return SceneItemGraphEffectComponent_1.v5y();
        var f = [];
        for (const c of t)
        {
            var s = SceneItemGraphEffectComponent_1.M5y(e, c);
            s.length < 2 || (s = GameSplineUtils_1.GameSplineUtils.AddSplineComponent(a, s)) && f.push(s)
        }
        if (0 === f.length) return a.K2_DestroyActor(), SceneItemGraphEffectComponent_1.v5y();
        let p = 0;
        return {
            Mode: n,
            Actor: a,
            SplineComponents: f,
            EffectHandle: p = r ? GameSplineUtils_1.GameSplineUtils.SpawnEffectAttachedToActor(a, i.ToUeVector(), r, "[SceneItemGraphEffectComponent.BuildStrokes]", o) : p
        }
    }
    static M5y(e, t)
    {
        var n = [];
        for (const o of t)
        {
            var r = e.GetNodeLocation(o);
            void 0 !== r && n.push(r)
        }
        return n
    }
    static S5y(e, t)
    {
        for (const r of t)
            for (const o of r)
            {
                var n = e.GetNodeLocation(o);
                if (void 0 !== n) return n
            }
    }
    static v5y()
    {
        return {
            Mode: 3,
            Actor: void 0,
            SplineComponents: [],
            EffectHandle: 0
        }
    }
};
SceneItemGraphEffectComponent = SceneItemGraphEffectComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(387)], SceneItemGraphEffectComponent);
exports.SceneItemGraphEffectComponent = SceneItemGraphEffectComponent;
//# sourceMappingURL=SceneItemGraphEffectComponent.js.map
