"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemGraphController = void 0;
const UE = require("ue");
ControllerBase_1 = require("../../../../Core/Framework/ControllerBase");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../GlobalData");
ModelManager_1 = require("../../../Manager/ModelManager");
SceneItemGraphDefine_1 = require("../Common/Define/SceneItemGraphDefine");
class SceneItemGraphController extends ControllerBase_1.ControllerBase
{
    static Register(e, r)
    {
        ModelManager_1.ModelManager.GraphModel.SceneItemGraphs?.set(e, r);
        1 === ModelManager_1.ModelManager.GraphModel.SceneItemGraphs?.size && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeModuleDebugLevel; this.fky);
        e = SceneItemGraphController.tNy();
        4 <= e && r.DebugDraw(e)
    }
    static Unregister(e)
    {
        ModelManager_1.ModelManager.GraphModel.SceneItemGraphs?.delete(e) && (0 === ModelManager_1.ModelManager.GraphModel.SceneItemGraphs.size && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeModuleDebugLevel; this.fky); this.vNy())
    }
    static tNy()
    {
        return ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(SceneItemGraphDefine_1.SCENE_ITEM_GRAPH_DEBUG_KEY) ?? 0
    }
    static vNy()
    {
        var e = GlobalData_1.GlobalData.World;
        r = (this.yNy && e && (UE.KismetSystemLibrary.FlushPersistentDebugLines(e), UE.KismetSystemLibrary.FlushDebugStrings(e)); this.yNy = !1; this.tNy());
        if (!(r < 4))
        {
            for (const t of ModelManager_1.ModelManager.GraphModel.SceneItemGraphs?.values() ?? []) t.DebugDraw(r);
            this.yNy = 0 < (ModelManager_1.ModelManager.GraphModel.SceneItemGraphs?.size ?? 0)
        }
    }
    static GetGraphByEntityId(e)
    {
        return ModelManager_1.ModelManager.GraphModel.SceneItemGraphs?.get(e)
    }
    static FindNearestGraph(e; r = 0)
    {
        let t = void 0;
        a = 0 < r ? r * r : Number.MAX_VALUE;
        for (const o of ModelManager_1.ModelManager.GraphModel.SceneItemGraphs?.values() ?? [])
        {
            var n = o.GetNearestNodeDistSquared(e);
            void 0 !== n && n < a && (a = n; t = o)
        }
        return t
    }
    static CollectCandidates(e, r, t)
    {
        var t = e.GetNodeIdAtLocation(r, t);
        return void 0 !== t ? e.GetNeighborNodeIds(t) : (t = e.GetCurrentEdge(r)) ? [t[0], t[1]] : []
    }
}(exports.SceneItemGraphController = SceneItemGraphController).yNy = !1;
SceneItemGraphController.fky = (e, r) =>
{
    e === SceneItemGraphDefine_1.SCENE_ITEM_GRAPH_DEBUG_KEY && SceneItemGraphController.vNy()
};
//# sourceMappingURL=SceneItemGraphController.js.map
