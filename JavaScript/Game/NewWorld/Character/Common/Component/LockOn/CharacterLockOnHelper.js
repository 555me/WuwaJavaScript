"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.EntityAddListener = void 0;
const EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
class EntityAddListener
{
    constructor()
    {
        this.hMp = void 0;
        this.lMp = void 0;
        this.tZ = !1;
        this.Jpe = (t, e, i) =>
        {
            e?.Valid && this.hMp && (this.lMp && !this.lMp(e) || this.hMp(e))
        }
    }
    Init(t, e)
    {
        this.tZ || (this.tZ = !0; this.hMp = t; this.lMp = e, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity; this.Jpe))
    }
    Clear()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.Jpe);
        this.hMp = void 0;
        this.lMp = void 0
    }
    static ListenMonsterAddOnce(e; i = 0)
    {
        const s = new EntityAddListener;
        let n = !1;
        return s.Init(t =>
        {
            n || t.Id !== i && (t.Entity?.GetComponent(0))?.IsMonster() && (n = !0, s.Clear(), e(t))
        }), () =>
        {
            n || (n = !0, s.Clear())
        }
    }
}
exports.EntityAddListener = EntityAddListener;
//# sourceMappingURL=CharacterLockOnHelper.js.map
