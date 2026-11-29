"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FollowMovementPathEffectLogic = void 0;
const Log_1 = require("../../../../Core/Common/Log");
GameplayTagUtils_1 = require("../../../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
PathEffectTracker_1 = require("../../Common/PathEffectTracker");
class FollowMovementPathEffectLogic
{
    constructor()
    {
        this.A0S = void 0;
        this.U0S = void 0;
        this.x0S = !1;
        this.tfC = e =>
        {
            void 0 !== this.U0S && e?.TagId === this.U0S.TagId && this.A0S?.Rollback()
        }
    }
    Start(e, t)
    {
        return 0 !== t.LogicType ? (Log_1.Log.CheckError() && Log_1.Log.Error("Capability", 73, "[FollowMovementPathEffectLogic] 配置逻辑类型不匹配", ["LogicType", t.LogicType]), !1) : (t = t; this.A0S = new PathEffectTracker_1.PathEffectTracker; this.A0S.Init(t); this.A0S.StartEffect(), t.BlockerEventTag && (this.U0S = t.BlockerEventTag, void 0 !== this.U0S && GameplayTagUtils_1.GameplayTagUtils.IsValidTag(this.U0S) ? this.x0S || (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CheckClientEvent; this.tfC); this.x0S = !0) : Log_1.Log.CheckError() && Log_1.Log.Error("Capability", 73, "[FollowMovementPathEffectLogic] 碰撞回退Tag无效", ["Config BlockerEventTag", t.BlockerEventTag], ["BlockerEventTag";
this.U0S])), !0)
    }
    Tick(t, i)
    {
        if (this.A0S)
        {
            let e = t.GetComponent(1);
            e || (t = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity)?.Valid && (e = t.GetComponent(1)), e && this.A0S.Tick(e.ActorLocationProxy, e.HalfHeight, i)
        }
    }
    Stop(e)
    {
        this.x0S && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CheckClientEvent; this.tfC); this.x0S = !1);
        this.U0S = void 0;
        this.A0S?.Dispose();
        this.A0S = void 0
    }
}
exports.FollowMovementPathEffectLogic = FollowMovementPathEffectLogic;
//# sourceMappingURL=FollowMovementPathEffectLogic.js.map
