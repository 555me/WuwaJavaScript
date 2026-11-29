"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.StalkAlertMarkPresentation = void 0;
const EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
StalkAlertMark_1 = require("../StalkAlertMark");
class StalkAlertMarkPresentation
{
    constructor(t)
    {
        this.nx = t;
        this.AlertnessType = 2;
        this.IsScreenSpace = !0;
        this.KTS = new Map;
        this.vYe = t =>
        {
            this.nx.EnsureAlertMarkApplied(t);
            t = this.KTS.get(t);
            t && (t.SetAlertIcon("SP_ComIconSign"), t.RefreshAlertValue(), t.StopUpdateAlertValue(), t.ActivateFoundEffect())
        };
        this.MYe = () =>
        {
            ModelManager_1.ModelManager.AlertMarkModel.RemoveAllByType(2)
        }
    }
    Initialize()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnStalkFound; this.vYe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnStalkFailed; this.MYe)
    }
    Apply(t)
    {
        var e = EntitySystem_1.EntitySystem.Get(t);
        s = e?.GetComponent(1);
        e = e?.GetComponent(54);
        return s?.Valid && e?.Valid ? (this.KTS.has(t) || (s = new StalkAlertMark_1.StalkAlertMark(this.nx.ParentItem, t); this.KTS.set(t, s)), 0) : 1
    }
    Remove(t)
    {
        this.KTS.get(t)?.Destroy();
        this.KTS.delete(t)
    }
    Tick()
    {
        for (const t of this.KTS.values()) t.CheckShowUiCondition() && t.Update()
    }
    HasMarks()
    {
        return 0 < this.KTS.size
    }
    Reset()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnStalkFound; this.vYe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnStalkFailed; this.MYe);
        for (const t of this.KTS.values()) t.Destroy();
        this.KTS.clear()
    }
}
exports.StalkAlertMarkPresentation = StalkAlertMarkPresentation;
//# sourceMappingURL=StalkAlertMarkPresentation.js.map
