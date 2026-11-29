"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QteCooperationHandler = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
SceneTeamController_1 = require("../../../SceneTeam/SceneTeamController");
class QteCooperationHandler
{
    Trigger(e, r, o)
    {
        if (!r.IsMyRole()) return e.IsMecha() || r.IsMecha() || (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "上场角色为其他玩家的角色", ["CreatureDataId";
r.GetCreatureDataId()]), SceneTeamController_1.SceneTeamController.TryUseMultiQte(r.EntityHandle)), !0;
        var e = e.EntityHandle;
        r = r.EntityHandle;
        t = e.Entity.GetComponent(111);
        n = r.Entity.GetComponent(111);
        a = e.Entity.GetComponent(229);
        if (!t || !n) return !1;
        var l = n.GetQteTagData();
        if (!l) return !1;
        let i = !1;
        return !a.HasAnyTag([504239013, 855966206]) && n.IsQteReady(e) && (t.UseExitSkill(r); i = n.ExecuteQte(e)), !(i ? l.ChangeRoleOnQte : l.ChangeRole)
    }
    Clear()
    {}
}
exports.QteCooperationHandler = QteCooperationHandler;
//# sourceMappingURL=QteCooperationHandler.js.map
