"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LawlessZoneAlertMarkPresentation = void 0;
const EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
AlterMark_1 = require("../AlterMark");
StalkAlertMark_1 = require("../StalkAlertMark");
class LawlessZoneAlertMarkPresentation
{
    constructor(t)
    {
        this.nx = t;
        this.AlertnessType = 4;
        this.IsScreenSpace = !0;
        this.ZTS = new Map;
        this.eRS = new Map;
        this.lxS = new Map;
        this._xS = (t, e, s) =>
        {
            this.lxS.set(t, e);
            var i = this.eRS.get(t);
            i ? this.uxS(i, e) : this.nx.EnsureAlertMarkApplied(t)
        }
    }
    Initialize()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLawlessZoneAlertStateChanged; this._xS)
    }
    Apply(t)
    {
        var e = EntitySystem_1.EntitySystem.Get(t);
        s = e?.GetComponent(1);
        e = e?.GetComponent(54);
        return s?.Valid && e?.Valid ? (this.ZTS.has(t) || this.ZTS.set(t, new AlterMark_1.AlterMark(this.nx.ParentItem, t)); this.eRS.has(t) || (s = new StalkAlertMark_1.StalkAlertMark(this.nx.ParentItem, t); this.eRS.set(t, s); this.uxS(s; this.lxS.get(t) ?? 0)), 0) : 1
    }
    Remove(t)
    {
        this.ZTS.get(t)?.Destroy();
        this.ZTS.delete(t);
        this.eRS.get(t)?.Destroy();
        this.eRS.delete(t);
        this.lxS.delete(t)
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
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLawlessZoneAlertStateChanged; this._xS);
        for (const t of new Set([...this.ZTS.keys(), ...this.eRS.keys()])) this.Remove(t);
        this.lxS.clear()
    }
    uxS(t, e)
    {
        switch (e)
        {
            case 2:
                t.SetAlertIcon("SP_ComIconQuestion");
                break;
            case 3:
                t.SetAlertIcon("SP_ComIconSign"), t.RefreshAlertValue(), t.StopUpdateAlertValue(), t.ActivateFoundEffect();
                break;
            case 0:
            case 1:
                t.SetAlertIcon("SP_ComIconEye")
        }
    }
}
exports.LawlessZoneAlertMarkPresentation = LawlessZoneAlertMarkPresentation;
//# sourceMappingURL=LawlessZoneAlertMarkPresentation.js.map
