"use strict";
var SceneItemGraphComponent_1;
__decorate = this && this.__decorate || function (e, t, r, n)
{
    var o;
    i = arguments.length;
    a = i < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, r) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, r, n);
    else
        for (var p = e.length - 1; 0 <= p; p--)(o = e[p]) && (a = (i < 3 ? o(a) : 3 < i ? o(t, r, a) : o(t, r)) || a);
    return 3 < i && a && Object.defineProperty(t, r, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemGraphComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Graph_1 = require("../../../../../Core/Container/Graph");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Transform_1 = require("../../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
GlobalData_1 = require("../../../../GlobalData");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
SceneItemGraphDefine_1 = require("../Define/SceneItemGraphDefine");
let SceneItemGraphComponent = SceneItemGraphComponent_1 = class SceneItemGraphComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.nHy = void 0
    }
    OnInitData(e)
    {
        var t;
        r = (this.Entity?.GetComponent(0))?.GetPbEntityInitData();
        return !!r && ((t = (0, IComponent_1.getComponent)(r.ComponentsData, "Graph3dComponent"))?.GraphConfig ? (this.nHy = SceneItemGraphComponent_1.sHy(t.GraphConfig, r.Transform); this.nHy.IsFullyConnected() || Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 73, "[SceneItemGraphComponent]图不连通，请检查配置", ["EntityId";
this.Entity.Id]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 73, "[SceneItemGraphComponent]未配置GraphConfig", ["EntityId";
this.Entity.Id]), !1))
    }
    OnStart()
    {
        return ControllerHolder_1.ControllerHolder.SceneItemGraphController.Register(this.Entity.Id, this), !0
    }
    OnEnd()
    {
        return ControllerHolder_1.ControllerHolder.SceneItemGraphController.Unregister(this.Entity.Id), !0
    }
    OnClear()
    {
        return !(this.nHy = void 0)
    }
    DebugDraw(e)
    {
        if (this.nHy)
        {
            var t = GlobalData_1.GlobalData.World;
            if (t)
            {
                var r;
                n = 6 <= e;
                for (const a of this.nHy.GetAllNodes()) UE.KismetSystemLibrary.D_DrawDebugSphere(t, a.Location.ToUeVector(), SceneItemGraphDefine_1.DEBUG_DRAW_NODE_RADIUS, SceneItemGraphDefine_1.DEBUG_DRAW_NODE_SEGMENTS, SceneItemGraphDefine_1.nodeColor, SceneItemGraphDefine_1.DEBUG_DRAW_PERSISTENT_DURATION, SceneItemGraphDefine_1.DEBUG_DRAW_LINE_THICKNESS), n && (r = new UE.VectorDouble(a.Location.X, a.Location.Y, a.Location.Z + SceneItemGraphDefine_1.DEBUG_DRAW_TEXT_Z_OFFSET), UE.KismetSystemLibrary.D_DrawDebugString(t, r, "Node " + a.Id, void 0, SceneItemGraphDefine_1.textColor, SceneItemGraphDefine_1.DEBUG_DRAW_PERSISTENT_DURATION));
                for (const p of this.nHy.GetAllEdges())
                {
                    var o = this.nHy.GetNodeLocation(p.From);
                    i = this.nHy.GetNodeLocation(p.To);
                    o && i && UE.KismetSystemLibrary.D_DrawDebugLine(t, o.ToUeVector(), i.ToUeVector(), SceneItemGraphDefine_1.edgeColor, SceneItemGraphDefine_1.DEBUG_DRAW_PERSISTENT_DURATION, SceneItemGraphDefine_1.DEBUG_DRAW_LINE_THICKNESS)
                }
            }
        }
    }
    GetNodeIdAtLocation(e, t)
    {
        return this.nHy?.GetNodeIdAtLocation(e, t)
    }
    GetCurrentEdge(e)
    {
        return this.nHy?.GetCurrentEdge(e)
    }
    GetNeighborNodeIds(e)
    {
        return this.nHy?.GetNeighborNodeIds(e) ?? []
    }
    GetNodeLocation(e)
    {
        return this.nHy?.GetNodeLocation(e)
    }
    GetNearestNodeDistSquared(e)
    {
        return this.nHy?.GetNearestNodeDistSquared(e)
    }
    GetGraph()
    {
        return this.nHy
    }
    static sHy(e, t; r = !1)
    {
        const n = new Graph_1.Graph(Graph_1.vector3Space, r);
        o = SceneItemGraphComponent_1.aHy(t);
        i = Vector_1.Vector.Create();
        return e.Nodes.forEach(e =>
        {
            i.Set(e.Position.X ?? 0, e.Position.Y ?? 0, e.Position.Z ?? 0);
            var t = Vector_1.Vector.Create();
            o.TransformPosition(i, t), n.AddNode(e.Id, t)
        }), e.Edges.forEach(e =>
        {
            n.AddEdge(e.Id, e.From, e.To)
        }), n
    }
    static aHy(e)
    {
        var t;
        r = Transform_1.Transform.Create();
        return e && (t = Rotator_1.Rotator.Create(e.Rot?.Y ?? 0, e.Rot?.Z ?? 0, e.Rot?.X ?? 0).Quaternion(); r.Set(Vector_1.Vector.Create(e.Pos.X ?? 0, e.Pos.Y ?? 0, e.Pos.Z ?? 0), t, Vector_1.Vector.Create(e.Scale?.X ?? 1, e.Scale?.Y ?? 1, e.Scale?.Z ?? 1))), r
    }
};
SceneItemGraphComponent = SceneItemGraphComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(388)], SceneItemGraphComponent);
exports.SceneItemGraphComponent = SceneItemGraphComponent;
//# sourceMappingURL=SceneItemGraphComponent.js.map
