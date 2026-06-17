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
        this.xFp = new Map;
        this.UpdateMarks = () =>
        {

            if (!(this.xFp.size <= 0))
            {

                var e, t;
                r = [];
                for ([e, t] of this.xFp) t.UpdateMark(), t.IsFinish() && r.push(e);
                for (const s of r) this.xFp.delete(s)
            }
        }
    }
    StartMark(e, t, r, s)
    {

        var n = ++this.MCt;
        a = new QuickHackMarkInstance_1.QuickHackMarkInstance;
        a.StartMark(n, e, t, r, s);
        this.xFp.set(n, a), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnQuickHackStartMark, a)
    }
    GetMarks()
    {

        return this.xFp.values()
    }
    Clear()
    {

        for (const e of this.xFp.values()) e.ClearMark();
        this.xFp.clear()
    }
}
exports.QuickHackMarkManager = QuickHackMarkManager;
//# sourceMappingURL=QuickHackMarkManager.js.map
