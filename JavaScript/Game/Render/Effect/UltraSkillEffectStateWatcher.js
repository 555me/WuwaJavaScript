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
        this.nmE = new Map;
        this.S_e = !1;
        this.dLe = () =>
        {
            this.smE()
        };
        this.smE = () =>
        {
            var t = new Set;
            for (const s of ModelManager_1.ModelManager.SceneTeamModel?.GetTeamItems() ?? [])
            {
                var e = s?.EntityHandle;
                s?.IsMyRole() && e && t.add(e.Id)
            }
            for (const i of Array.from(this.nmE.keys())) t.has(i) || this.amE(i);
            for (const r of t) this.nmE.has(r) || this.hmE(r)
        };
        this.hmE = s =>
        {
            var t;
            e = EntitySystem_1.EntitySystem.Get(s)?.GetComponent(217);
            e && (t = (t, e) =>
            {
                t === UltraSkillEffectStateWatcher.lmE && EffectSystem_1.EffectSystem.SetEntityUltraSkillState(s, e)
            }, e.AddTagAddOrRemoveListener(UltraSkillEffectStateWatcher.lmE, t); this.nmE.set(s, t), EffectSystem_1.EffectSystem.SetEntityUltraSkillState(s, e.HasTag(UltraSkillEffectStateWatcher.lmE)))
        };
        this.amE = t =>
        {
            var e = this.nmE.get(t);
            e && (this.nmE.delete(t), EntitySystem_1.EntitySystem.Get(t)?.GetComponent(217)?.RemoveTagAddOrRemoveListener(UltraSkillEffectStateWatcher.lmE, e), EffectSystem_1.EffectSystem.SetEntityUltraSkillState(t, !1))
        }
    }
    Init()
    {
        this.S_e || (this.S_e = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.dLe); this.smE())
    }
    Clear()
    {
        if (this.S_e)
        {
            this.S_e = !1, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.dLe);
            for (const t of Array.from(this.nmE.keys())) this.amE(t);
            this.nmE.clear()
        }
    }
}(exports.UltraSkillEffectStateWatcher = UltraSkillEffectStateWatcher).lmE = 1733479717;
//# sourceMappingURL=UltraSkillEffectStateWatcher.js.map
