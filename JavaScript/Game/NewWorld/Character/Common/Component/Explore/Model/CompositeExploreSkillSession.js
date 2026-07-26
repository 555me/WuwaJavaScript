"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CompositeExploreSkillSession = exports.compositeExploreSkillConfigs = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Time_1 = require("../../../../../../../Core/Common/Time");
InputDefine_1 = require("../../Input/InputLayerFunction/InputDefine");
COMPOSITE_SESSION_TIMEOUT_MS = 5e3;
exports.compositeExploreSkillConfigs = new Map([[InputDefine_1.SKILL_ID_MOTORCYCLE_KITE_HOOK,
{
    Name: "MotorcycleKiteHook",
    EntrySkillId: InputDefine_1.SKILL_ID_MOTORCYCLE_KITE_HOOK,
    ExitSkillId: InputDefine_1.SKILL_ID_XA_KITE
}]]);
class CompositeExploreSkillSession
{
    constructor()
    {
        this.ActiveCompositeSession = void 0
    }
    IsCompositeSessionExpired()
    {
        return !!this.ActiveCompositeSession && Time_1.Time.Now - this.ActiveCompositeSession.CreatedTime >= COMPOSITE_SESSION_TIMEOUT_MS
    }
    TryCleanStaleCompositeSession(e, o, i)
    {
        var t, s;
        r = this.ActiveCompositeSession;
        return !(!r || (t = this.IsCompositeSessionExpired(); s = e !== r.Config.EntrySkillId && e !== r.Config.ExitSkillId, !t && !s) || (Log_1.Log.CheckWarn() && Log_1.Log.Warn(o, 80, "复合探索技能会话被容错清除: " + i, ["SkillId", e], ["CompositeName", r.Config.Name], ["Expired", t], ["UnrelatedSkill", s], ["SessionAge", Time_1.Time.Now - r.CreatedTime]); this.ActiveCompositeSession = void 0))
    }
}
exports.CompositeExploreSkillSession = CompositeExploreSkillSession;
//# sourceMappingURL=CompositeExploreSkillSession.js.map
