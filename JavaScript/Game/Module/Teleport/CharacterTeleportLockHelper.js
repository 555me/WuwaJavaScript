"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterTeleportLockHelper = void 0;
const EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
class CharacterTeleportLockHelper
{
    static Lock(e)
    {
        0 === this.Q1E.size && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.dLe));
        this.Q1E.add(e);
        this.X1E()
    }
    static Unlock(e)
    {
        !this.Q1E.delete(e) || 0 < this.Q1E.size || (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.dLe); this.Y1E())
    }
    static X1E()
    {
        this.z1E(ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)
    }
    static z1E(e)
    {
        var t;
        this.LUp?.Valid && this.LUp.Id === e?.Id || (this.Y1E(), e?.Valid && (t = e.Entity?.GetComponent(131)) && (t.TeleportLock = !0; this.LUp = e))
    }
    static Y1E()
    {
        var e;
        this.LUp?.Valid && (e = this.LUp.Entity?.GetComponent(131)) && (e.TeleportLock = !1);
        this.LUp = void 0
    }
}
exports.CharacterTeleportLockHelper = CharacterTeleportLockHelper, (_a = CharacterTeleportLockHelper).Q1E = new Set;
CharacterTeleportLockHelper.LUp = void 0;
CharacterTeleportLockHelper.xie = e =>
{
    _a.z1E(e)
};
CharacterTeleportLockHelper.dLe = () =>
{
    _a.X1E()
};
//# sourceMappingURL=CharacterTeleportLockHelper.js.map
