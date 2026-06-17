"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuickHackMarkManager = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
QuickHackMarkInstance_1 = require("./QuickHackMarkInstance");
class QuickHackMarkManager
{
    constructor()
    {
        this.MCt = 0;
        this.L6p = new Map;
        this.UpdateMarks = () =>
        {
            if (!(this.L6p.size <= 0))
            {
                var e, t;
                r = [];
                for ([e, t] of this.L6p) t.UpdateMark(), t.IsFinish() && r.push(e);
                for (const s of r) this.L6p.delete(s)
            }
        }
    }
    StartMark(e, t, r, s)
    {
        var n = ++this.MCt;
        a = new QuickHackMarkInstance_1.QuickHackMarkInstance;
        a.StartMark(n, e, t, r, s);
        this.L6p.set(n, a), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnQuickHackStartMark, a)
    }
    GetMarks()
    {
        return this.L6p.values()
    }
    Clear()
    {
        for (const e of this.L6p.values()) e.ClearMark();
        this.L6p.clear()
    }
}
exports.QuickHackMarkManager = QuickHackMarkManager;
//# sourceMappingURL=QuickHackMarkManager.js.map
