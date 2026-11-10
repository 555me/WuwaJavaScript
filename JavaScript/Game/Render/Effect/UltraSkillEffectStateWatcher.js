"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UltraSkillEffectStateWatcher = void 0;
const EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
EffectSystem_1 = require("../../Effect/EffectSystem");
ModelManager_1 = require("../../Manager/ModelManager");
class UltraSkillEffectStateWatcher
{
    constructor()
    {
        this.p$M = new Map;
        this.S_e = !1;
        this.dLe = () =>
        {
            this.v$M()
        };
        this.v$M = () =>
        {
            var t = new Set;
            for (const s of ModelManager_1.ModelManager.SceneTeamModel?.GetTeamItems() ?? [])
            {
                var e = s?.EntityHandle;
                s?.IsMyRole() && e && t.add(e.Id)
            }
            for (const i of Array.from(this.p$M.keys())) t.has(i) || this.S$M(i);
            for (const r of t) this.p$M.has(r) || this.y$M(r)
        };
        this.y$M = s =>
        {
            var t;
            e = EntitySystem_1.EntitySystem.Get(s)?.GetComponent(215);
            e && (t = (t, e) =>
            {
                t === UltraSkillEffectStateWatcher.M$M && EffectSystem_1.EffectSystem.SetEntityUltraSkillState(s, e)
            }, e.AddTagAddOrRemoveListener(UltraSkillEffectStateWatcher.M$M, t); this.p$M.set(s, t), EffectSystem_1.EffectSystem.SetEntityUltraSkillState(s, e.HasTag(UltraSkillEffectStateWatcher.M$M)))
        };
        this.S$M = t =>
        {
            var e = this.p$M.get(t);
            e && (this.p$M.delete(t), EntitySystem_1.EntitySystem.Get(t)?.GetComponent(215)?.RemoveTagAddOrRemoveListener(UltraSkillEffectStateWatcher.M$M, e), EffectSystem_1.EffectSystem.SetEntityUltraSkillState(t, !1))
        }
    }
    Init()
    {
        this.S_e || (this.S_e = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.dLe); this.v$M())
    }
    Clear()
    {
        if (this.S_e)
        {
            this.S_e = !1, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.dLe);
            for (const t of Array.from(this.p$M.keys())) this.S$M(t);
            this.p$M.clear()
        }
    }
}(exports.UltraSkillEffectStateWatcher = UltraSkillEffectStateWatcher).M$M = 1733479717;
//# sourceMappingURL=UltraSkillEffectStateWatcher.js.map
