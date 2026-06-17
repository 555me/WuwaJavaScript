"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SlashGameplayController = void 0;
const ControllerBase_1 = require("../../../../Core/Framework/ControllerBase");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
class SlashGameplayController extends ControllerBase_1.ControllerBase
{

    static OnInit()
    {

        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEntityBeSlashAim; this.db1), !0
    }
    static OnClear()
    {

        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEntityBeSlashAim; this.db1);
        this.rL1.clear();
        this._b1.clear();
        this.oL1.clear(), !0
    }
    static CheckGroups()
    {

        if (0 === this._b1.size) return !0;
        for (const t of this.rL1)
        {

            let e = !0;
            for (const r of t)
                if (!this._b1.has(r))
                {

                    e = !1;
                    break
                } if (e) return !0
        }
        return !1
    }
    static AddGroupEntities(e)
    {

        this.rL1.add(e);
        var t = new Set;
        for (const r of this.oL1) e.has(r) && (this._b1.add(r), t.add(r));
        for (const o of t) this.oL1.delete(o)
    }
    static RemoveGroupEntities(e)
    {

        this.rL1.delete(e)
    }
}
exports.SlashGameplayController = SlashGameplayController, (_a = SlashGameplayController).rL1 = new Set;
SlashGameplayController._b1 = new Set;
SlashGameplayController.oL1 = new Set;
SlashGameplayController.db1 = (e, t) =>
{

    let r = !1;
    for (const o of _a.rL1)
        if (o.has(e))
        {

            r = !0;
            break
        } r || e.GetComponent(0)?.GetRemoveState() ? t ? _a._b1.add(e) : _a._b1.delete(e) : _a.oL1.add(e)
};
//# sourceMappingURL=SlashGameplayController.js.map
