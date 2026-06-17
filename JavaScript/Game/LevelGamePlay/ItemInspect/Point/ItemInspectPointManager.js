"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ItemInspectPointManager = void 0;
const ItemInspectPoint_1 = require("./ItemInspectPoint");
class ItemInspectPointManager
{

    constructor()
    {

        this.fQu = new Map;
        this.gQu = 0;
        this.CQu = 0
    }
    CreatePoint(t)
    {

        var e = new ItemInspectPoint_1.ItemInspectPoint;
        n = (e.EffectConfigs = t.InteractEffects, t.Tag);
        n = (e.TagId = n; e.CancelTrace = t.CancelRaycast ?? !1; e.ProtectTime = t.ProtectTime ?? 0; this.fQu.set(n, e), t.IsValidPoint);
        return (e.IsValid = n) && this.gQu++, e
    }
    OnCheckPoint()
    {}
    GetMaxValidCount()
    {

        return this.gQu
    }
    GetCheckedValidCount()
    {

        return this.CQu
    }
    GetPoint(t)
    {

        return this.fQu.get(t)
    }
    CheckPoint(t)
    {

        t = this.fQu.get(t);
        t && !t.IsChecked && (t.IsChecked = !0; this.CQu++; this.OnCheckPoint())
    }
}
exports.ItemInspectPointManager = ItemInspectPointManager;
//# sourceMappingURL=ItemInspectPointManager.js.map
