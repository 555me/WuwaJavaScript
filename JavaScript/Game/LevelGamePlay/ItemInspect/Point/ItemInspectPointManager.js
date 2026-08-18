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
        r = (e.EffectConfigs = t.InteractEffects, t.Tag);
        r = (e.TagId = r; e.CancelTrace = t.CancelRaycast ?? !1; e.ProtectTime = t.ProtectTime ?? 0; e.InteractionConfig = t.InteractionConfig; this.fQu.set(r, e), t.IsValidPoint);
        return (e.IsValid = r) && this.gQu++, e
    }
    IsCurrentStageComplete()
    {
        return !1
    }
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
        return !!t && !t.IsChecked && (t.IsChecked = !0; this.CQu++; this.IsCurrentStageComplete())
    }
    GetCurrentStageInteractionType()
    {}
    GetCurrentStageDragPoint()
    {}
    GetCurrentStageEnterEffects()
    {}
    ShouldResetAfterCurrentStageEnd()
    {
        return !1
    }
    HasNextStage()
    {
        return !1
    }
    AdvanceToNextStage()
    {
        return !1
    }
    ActivateCurrentStage()
    {}
}
exports.ItemInspectPointManager = ItemInspectPointManager;
//# sourceMappingURL=ItemInspectPointManager.js.map
