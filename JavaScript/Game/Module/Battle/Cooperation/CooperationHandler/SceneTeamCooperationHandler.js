"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneTeamCooperationHandler = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
SceneTeamController_1 = require("../../../SceneTeam/SceneTeamController");
SceneTeamDefine_1 = require("../../../SceneTeam/SceneTeamDefine");
ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController");
class SceneTeamCooperationHandler
{
    Trigger(e, r, o)
    {
        var n = r.EntityHandle;
        l = n.Entity.GetComponent(111).IsInQte;
        n = n.Entity.CheckGetComponent(106).IsChangeRoleCoolDown();
        if (!l)
        {
            if (n) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamInCD"), !1;
            l = e.EntityHandle.Entity.GetComponent(229);
            if (l.HasTag(-2044964178) && l.HasAnyTag(SceneTeamDefine_1.beHitTagList)) return Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "被击硬直时间无法换人", ["roleId";
e.GetConfigId]), !1
        }
        n = 0 === o?.Source;
        return SceneTeamController_1.SceneTeamController.RequestChangeRole(r.GetCreatureDataId(),
        {
            FilterSameRole: !0,
            GoDownWaitSkillEnd: !0,
            ForceInheritTransform: !1,
            AiPossessWhenGoDown: !n && e.IsMecha() && !r.IsMecha(),
            MechaDriverPoly: this.c9S(e, r, o)
        }), !0
    }
    c9S(e, r, o)
    {
        o = 0 === o?.Source;
        return e.IsMecha() ? 3 : o && !e.IsMecha() && r.IsMecha() ? 1 : 0
    }
    Clear()
    {}
}
exports.SceneTeamCooperationHandler = SceneTeamCooperationHandler;
//# sourceMappingURL=SceneTeamCooperationHandler.js.map
