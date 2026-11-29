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
        this.OKy = void 0;
        this.FKy = void 0;
        this.lHy = !1;
        this.NKy = e =>
        {
            var t;
            this.OKy = void 0, e && this.Valid && this.Lo && ((e = (ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.Lo.Graph3dEntityId)?.Entity?.GetComponent(391))?.GetGraph()) ? (t = SceneItemGraphDefine_1.graph3dEffectPathMap[this.Lo.EffectType.Type]) ? (this.FKy = SceneItemGraphEffectComponent_1.VKy(e, t; this.Entity.Id); 3 === this.FKy.Mode ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 73, "[SceneItemGraphEffectComponent]图分解Spline失败", ["EntityId";
this.Entity.Id], ["Graph3dEntityId";
this.Lo.Graph3dEntityId]); this.FKy = void 0) : this.HKy()) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 73, "[SceneItemGraphEffectComponent]未配置特效路径映射", ["EffectType";
this.Lo.EffectType.Type]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 73, "[SceneItemGraphEffectComponent]未找到图数据", ["EntityId";
this.Entity.Id], ["Graph3dEntityId";
this.Lo.Graph3dEntityId]))
        };
        this.C4y = (e, t) =>
        {
            e === SceneItemGraphDefine_1.SCENE_ITEM_GRAPH_EFFECT_DEBUG_KEY && this.HKy()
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
        return this.Lo && (this.OKy = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("[SceneItemGraphEffectComponent] 等待3D图实体创建"; this.Lo.Graph3dEntityId; this.NKy, 6e4, !1, !0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeModuleDebugLevel; this.C4y)), !0
    }
    OnEnd()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeModuleDebugLevel; this.C4y);
        this.OKy && (this.OKy.Cancel(); this.OKy = void 0);
        this.jKy();
        this.$Ky(), !0
    }
    OnClear()
    {
        return !(this.Lo = void 0)
    }
    HKy()
    {
        4 <= (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(SceneItemGraphDefine_1.SCENE_ITEM_GRAPH_EFFECT_DEBUG_KEY) ?? 0) ? !this.lHy && this.FKy && (GameSplineUtils_1.GameSplineUtils.DebugDrawSplines(this.FKy.SplineComponents, SceneItemGraphDefine_1.SCENE_ITEM_GRAPH_EFFECT_DEBUG_KEY); this.lHy = !0) : this.jKy()
    }
    jKy()
    {
        var e;
        this.lHy && (this.lHy = !1; e = GlobalData_1.GlobalData.World) && (UE.KismetSystemLibrary.FlushPersistentDebugLines(e), UE.KismetSystemLibrary.FlushDebugStrings(e))
    }
    $Ky()
    {
        this.FKy && (EffectSystem_1.EffectSystem.IsValid(this.FKy.EffectHandle) && EffectSystem_1.EffectSystem.StopEffectById(this.FKy.EffectHandle, "[SceneItemGraphEffectComponent.ClearBuildResult]", !0); this.FKy.Actor?.IsValid() && this.FKy.Actor.K2_DestroyActor(); this.FKy = void 0)
    }
    static VKy(e, t, n)
    {
        var r;
        return 0 === e.EdgeCount ? SceneItemGraphEffectComponent_1.WKy() : void 0 !== (r = GraphEulerStroke_1.GraphEulerStroke.TryGetSingleStroke(e)) && 2 <= r.length ? SceneItemGraphEffectComponent_1.KKy(e, [r], 0, t, n) : 0 < (r = GraphEulerStroke_1.GraphEulerStroke.DecomposeToStrokes(e)).length ? SceneItemGraphEffectComponent_1.KKy(e, r, 1, t, n) : 0 < (r = GraphEulerStroke_1.GraphEulerStroke.SplitToEdges(e)).length ? SceneItemGraphEffectComponent_1.KKy(e, r, 2, t, n) : SceneItemGraphEffectComponent_1.WKy()
    }
    static KKy(e, t, n, r, o)
    {
        var i = SceneItemGraphEffectComponent_1.QKy(e, t);
        if (!i) return SceneItemGraphEffectComponent_1.WKy();
        var a = GameSplineUtils_1.GameSplineUtils.SpawnSplineHostActor(i.ToUeVector(), "SceneItemGraphEffectComponentHostActor_" + o);
        if (!a) return SceneItemGraphEffectComponent_1.WKy();
        var f = [];
        for (const c of t)
        {
            var s = SceneItemGraphEffectComponent_1.XKy(e, c);
            s.length < 2 || (s = GameSplineUtils_1.GameSplineUtils.AddSplineComponent(a, s)) && f.push(s)
        }
        if (0 === f.length) return a.K2_DestroyActor(), SceneItemGraphEffectComponent_1.WKy();
        let p = 0;
        return {
            Mode: n,
            Actor: a,
            SplineComponents: f,
            EffectHandle: p = r ? GameSplineUtils_1.GameSplineUtils.SpawnEffectAttachedToActor(a, i.ToUeVector(), r, "[SceneItemGraphEffectComponent.BuildStrokes]", o) : p
        }
    }
    static XKy(e, t)
    {
        var n = [];
        for (const o of t)
        {
            var r = e.GetNodeLocation(o);
            void 0 !== r && n.push(r)
        }
        return n
    }
    static QKy(e, t)
    {
        for (const r of t)
            for (const o of r)
            {
                var n = e.GetNodeLocation(o);
                if (void 0 !== n) return n
            }
    }
    static WKy()
    {
        return {
            Mode: 3,
            Actor: void 0,
            SplineComponents: [],
            EffectHandle: 0
        }
    }
};
SceneItemGraphEffectComponent = SceneItemGraphEffectComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(392)], SceneItemGraphEffectComponent);
exports.SceneItemGraphEffectComponent = SceneItemGraphEffectComponent;
//# sourceMappingURL=SceneItemGraphEffectComponent.js.map
