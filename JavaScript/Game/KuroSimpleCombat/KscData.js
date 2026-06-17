"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KscRemoveContext = exports.kscEntityRemoveReasonList = exports.KscEntityRemoveReason = exports.landFireRemoveReason = void 0;
const FNameUtil_1 = require("../../Core/Utils/FNameUtil");
Vector_1 = require("../../Core/Utils/Math/Vector");
exports.landFireRemoveReason = FNameUtil_1.FNameUtil.GetDynamicFName("LandFireRemove");
class KscEntityRemoveReason
{}(exports.KscEntityRemoveReason = KscEntityRemoveReason).Dead = FNameUtil_1.FNameUtil.GetDynamicFName("Dead");
KscEntityRemoveReason.WorldKill = FNameUtil_1.FNameUtil.GetDynamicFName("WorldKill");
KscEntityRemoveReason.Arrival = FNameUtil_1.FNameUtil.GetDynamicFName("Arrival");
KscEntityRemoveReason.Coin = FNameUtil_1.FNameUtil.GetDynamicFName("Coin");
KscEntityRemoveReason.LandFire = exports.landFireRemoveReason;
KscEntityRemoveReason.CombatDirty = FNameUtil_1.FNameUtil.GetDynamicFName("CombatDirty");
KscEntityRemoveReason.Destroy = FNameUtil_1.FNameUtil.GetDynamicFName("Destroy");
exports.kscEntityRemoveReasonList = [KscEntityRemoveReason.Dead, KscEntityRemoveReason.WorldKill, KscEntityRemoveReason.Coin, KscEntityRemoveReason.CombatDirty, KscEntityRemoveReason.Destroy];
class KscRemoveContext
{

    constructor()
    {

        this.CreatureDataId = 0;
        this.KillerId = 0;
        this.KillerType = void 0;
        this.IsPreview = !1;
        this.Location = Vector_1.Vector.Create();
        this.ReasonName = void 0;
        this.ClearCell = !1;
        this.EffectRange = 0;
        this.FireNum = 0;
        this.Params = void 0
    }
    InitFromRemoveContext(t, e)
    {

        this.CreatureDataId = e.get(t.EntityId)?.CreatureDataId ?? 0;
        this.KillerId = e.get(t.EntityIdKillBy)?.CreatureDataId ?? 0;
        this.KillerType = FNameUtil_1.FNameUtil.GetDynamicFName(t.EntityTypeKillBy.toString());
        this.IsPreview = t.IsPreview;
        this.Location.DeepCopy(t.Location);
        this.ReasonName = FNameUtil_1.FNameUtil.GetDynamicFName(t.ReasonName.toString());
        this.ClearCell = !1;
        this.EffectRange = 0;
        this.FireNum = 0;
        this.Params = void 0
    }
    InitFromLandFireContext(t, e)
    {

        this.CreatureDataId = e.get(t.SpawnerEntityId)?.CreatureDataId ?? 0;
        this.KillerId = this.CreatureDataId;
        this.KillerType = void 0;
        this.IsPreview = !1;
        this.Location.Set(0, 0, 0);
        this.ReasonName = exports.landFireRemoveReason;
        this.ClearCell = t.ClearCell;
        this.EffectRange = t.EffectRange;
        this.FireNum = t.FireNum;
        this.Params = t.Params
    }
}
exports.KscRemoveContext = KscRemoveContext;
//# sourceMappingURL=KscData.js.map
