"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameSplineModel = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../Core/Actor/ActorSystem");
Info_1 = require("../../../Core/Common/Info");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
TowerDefenseEventController_1 = require("../../Module/TowerDefenseEvent/TowerDefenseEventController");
GameSplineUtils_1 = require("./GameSplineUtils");
TsGameSplineActor_1 = require("./TsGameSplineActor");
TIMER_PERIOD = 5e3;
class ActorId
{
    constructor(e, r)
    {
        this.Id = e;
        this.Type = r
    }
}
class GameSplineModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Jye = new Map;
        this.j3 = void 0;
        this.CurWindPipelineResistance = 0;
        this.CurWindPipelineSpeedLimit = 0;
        this.zye = () =>
        {
            for (var [e, r] of this.Jye)
            {
                for (const t of r[2]) switch (t.Type)
                {
                    case 0:
                        ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t.Id) || r[2].delete(t);
                        break;
                    case 1:
                        EntitySystem_1.EntitySystem.Get(t.Id) || r[2].delete(t);
                        break;
                    case 2:
                        ModelManager_1.ModelManager.TowerDefenseEventModel.GetEntity(t.Id) || ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel?.IsCreatureIdValid(t.Id) || r[2].delete(t);
                        break;
                    case 3:
                        TowerDefenseEventController_1.TowerDefenseEventController.IsInPreview() || r[2].delete(t)
                }
                r[2].size || (ActorSystem_1.ActorSystem.Put("GameSplineModel.CheckAndReleaseActor", r[0]); this.Jye.delete(e))
            }!this.Jye.size && this.j3 && (TimerSystem_1.TimerSystem.Remove(this.j3); this.j3 = void 0)
        }
    }
    LoadAndGetSplineComponent(e, r; t = 0)
    {
        let o = this.Jye.get(e);
        var s;
        return o || (s = ActorSystem_1.ActorSystem.Get(TsGameSplineActor_1.default.StaticClass(), new UE.TransformDouble), Info_1.Info.IsPlayInEditor && s.SetActorLabel("TsGameSplineActor_" + e); o = [s, GameSplineUtils_1.GameSplineUtils.InitGameSplineBySplineEntity(e, s), new Set]; this.Jye.set(e, o); this.j3) || (this.j3 = TimerSystem_1.TimerSystem.Forever(this.zye, TIMER_PERIOD)), o[2].add(new ActorId(r, t)), o[1]
    }
    GetSplineActorBySplineId(e)
    {
        e = this.Jye.get(e);
        if (e) return e[0]
    }
    ReleaseSpline(e, r; t = 0)
    {
        var o = this.Jye.get(e);
        if (o)
            for (const s of o[2]) s.Id === r && s.Type === t && o[2].delete(s)
    }
}
exports.GameSplineModel = GameSplineModel;
//# sourceMappingURL=GameSplineModel.js.map
