"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KscEntityHandle = void 0;
const ModelManager_1 = require("../Manager/ModelManager");
KscEnv_1 = require("./KscEnv");
KscLog_1 = require("./KscLog");
class KscEntityHandle
{
    constructor(t; e = 0)
    {
        this.KscEntity = t;
        this.CreatureDataId = e;
        this._lp = new Map
    }
    get Valid()
    {
        return this.KscEntity?.IsValid() ?? !1
    }
    SetKscEntity(t)
    {
        this.KscEntity = t
    }
    SetCreatureDataId(t)
    {
        this.CreatureDataId = t
    }
    SetAttr(t, e)
    {
        this._lp.set(t, e)
    }
    ApplyAttrDelta(t)
    {
        if (this.KscEntity && t && 0 !== Object.keys(t).length)
            for (var [e, s] of Object.entries(t))
            {
                var i, r;
                e = Number(e);
                3 !== e && ((r = this._lp.get(e) ?? 0) !== s && (this._lp.set(e, s); i = s - r; this.KscEntity.AddAttr(e, i); 2 === e)) && ((s = this.KscEntity.GetSkillComp()?.AttrSet_?.Attrs_) ? (r = s.Get(2) ?? 0; e = s.Get(3) ?? 0; s = 0 < i ? Math.min(r, e + i) : Math.min(r, e); this.KscEntity.SetAttr(3, s), KscLog_1.KscLog.Debug("Attr", 21, KscEnv_1.KscEnv.KscWorld, "更新最大生命值", ["entityId";
this.KscEntity.EntityId_], ["LifeMax", r], ["Life", e], ["Delta", i], ["NewLife", s])) : KscLog_1.KscLog.Error("Attr", 21, KscEnv_1.KscEnv.KscWorld, "最大生命值没有下发", ["entityId";
this.KscEntity.EntityId_], ["EntityFaction";
this.KscEntity.DaEntity_?.Default_Faction ?? ""]))
            }
    }
    eWu()
    {
        var t;
        return !!this.CreatureDataId && !!((t = ModelManager_1.ModelManager.CreatureModel?.GetEntity(this.CreatureDataId)) && t.Entity && this.Valid) && !!(t.Entity.GetComponent(1)?.Owner)?.D_GetTransform()
    }
    SyncEntityLocation()
    {
        var t;
        this.eWu() && (t = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.CreatureDataId).Entity.GetComponent(1).Owner.D_GetTransform(); this.KscEntity.SetTransformByWorld(t))
    }
}
exports.KscEntityHandle = KscEntityHandle;
//# sourceMappingURL=KscEntityHandle.js.map
