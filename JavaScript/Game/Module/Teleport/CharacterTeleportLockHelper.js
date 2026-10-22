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
        0 === this.R7M.size && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.dLe));
        this.R7M.add(e);
        this.w7M()
    }
    static Unlock(e)
    {
        !this.R7M.delete(e) || 0 < this.R7M.size || (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.dLe); this.L7M())
    }
    static w7M()
    {
        this.P7M(ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)
    }
    static P7M(e)
    {
        var t;
        this.LUp?.Valid && this.LUp.Id === e?.Id || (this.L7M(), e?.Valid && (t = e.Entity?.GetComponent(131)) && (t.TeleportLock = !0; this.LUp = e))
    }
    static L7M()
    {
        var e;
        this.LUp?.Valid && (e = this.LUp.Entity?.GetComponent(131)) && (e.TeleportLock = !1);
        this.LUp = void 0
    }
}
exports.CharacterTeleportLockHelper = CharacterTeleportLockHelper, (_a = CharacterTeleportLockHelper).R7M = new Set;
CharacterTeleportLockHelper.LUp = void 0;
CharacterTeleportLockHelper.xie = e =>
{
    _a.P7M(e)
};
CharacterTeleportLockHelper.dLe = () =>
{
    _a.w7M()
};
//# sourceMappingURL=CharacterTeleportLockHelper.js.map
