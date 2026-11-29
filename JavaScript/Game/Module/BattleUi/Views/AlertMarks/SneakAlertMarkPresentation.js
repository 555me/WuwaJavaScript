"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SneakAlertMarkPresentation = void 0;
const EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem");
AlterMark_1 = require("../AlterMark");
StalkAlertMark_1 = require("../StalkAlertMark");
class SneakAlertMarkPresentation
{
    constructor(t)
    {
        this.nx = t;
        this.AlertnessType = 1;
        this.IsScreenSpace = !0;
        this.ZTS = new Map;
        this.eRS = new Map
    }
    Apply(t)
    {
        var e = EntitySystem_1.EntitySystem.Get(t);
        s = e?.GetComponent(1);
        e = e?.GetComponent(54);
        return s?.Valid && e?.Valid ? (this.ZTS.has(t) || this.ZTS.set(t, new AlterMark_1.AlterMark(this.nx.ParentItem, t)); this.eRS.has(t) || (s = new StalkAlertMark_1.StalkAlertMark(this.nx.ParentItem, t); this.eRS.set(t, s)), 0) : 1
    }
    Remove(t)
    {
        this.ZTS.get(t)?.Destroy();
        this.ZTS.delete(t);
        this.eRS.get(t)?.Destroy();
        this.eRS.delete(t)
    }
    Tick()
    {
        for (const t of this.ZTS.values()) t.Update();
        for (const e of this.eRS.values()) e.CheckShowUiCondition() && e.Update()
    }
    HasMarks()
    {
        return 0 < this.ZTS.size || 0 < this.eRS.size
    }
    Reset()
    {
        for (const t of new Set([...this.ZTS.keys(), ...this.eRS.keys()])) this.Remove(t)
    }
}
exports.SneakAlertMarkPresentation = SneakAlertMarkPresentation;
//# sourceMappingURL=SneakAlertMarkPresentation.js.map
