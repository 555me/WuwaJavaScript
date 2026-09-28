"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemStreamingTriggerController = void 0;
const ControllerBase_1 = require("../../../../Core/Framework/ControllerBase");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
Global_1 = require("../../../Global");
ModelManager_1 = require("../../../Manager/ModelManager");
ARBITRATE_INTERVAL = 100;
class SceneItemStreamingTriggerController extends ControllerBase_1.ControllerBase
{
    static Register(e)
    {
        var r = ModelManager_1.ModelManager.SceneItemStreamingTriggerModel;
        r.Triggers || (r.Triggers = new Set), r.Triggers.has(e) || (r.Triggers.add(e); this.GOe(); this.VC())
    }
    static Unregister(e)
    {
        var r = ModelManager_1.ModelManager.SceneItemStreamingTriggerModel;
        r.Triggers && r.Triggers.delete(e) && (this.VC(); this.GOe())
    }
    static GOe()
    {
        var e = ModelManager_1.ModelManager.SceneItemStreamingTriggerModel;
        r = 1 < (e.Triggers?.size ?? 0);
        r != !!e.TimerHandle && (r ? e.TimerHandle = TimerSystem_1.TimerSystem.Forever(this.VC, ARBITRATE_INTERVAL, void 0, void 0, "SceneItemStreamingTriggerArbitrate") : (e.TimerHandle.Remove(); e.TimerHandle = void 0))
    }
}(exports.SceneItemStreamingTriggerController = SceneItemStreamingTriggerController).VC = () =>
{
    var t = ModelManager_1.ModelManager.SceneItemStreamingTriggerModel.Triggers;
    if (t && 0 !== t.size)
        if (1 === t.size)
            for (const e of t) e.NotifyApplyStreamingSource(!0);
        else
        {
            var o = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
            if (o)
            {
                let e = void 0;
                r = Number.MAX_VALUE;
                for (const i of t)
                {
                    var a = i.GetWorldLocation();
                    a && (a = Vector_1.Vector.DistSquared(a, o)) < r && (r = a; e = i)
                }
                for (const s of t) s !== e && s.NotifyApplyStreamingSource(!1);
                e?.NotifyApplyStreamingSource(!0)
            }
        }
};
//# sourceMappingURL=SceneItemStreamingTriggerController.js.map
