"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PotatoSubModel = void 0;
const KscSubModelBase_1 = require("../KscSubModelBase");
class PotatoSubModel extends KscSubModelBase_1.KscSubModelBase
{
    constructor()
    {
        super(...arguments);
        this.BulletDataTable = void 0;
        this.HNu = new Map;
        this.WeaponKscEntityMap = new Map;
        this.DamageMap = new Map;
        this.GoldNum = 0;
        this.PropertyUpperBoundMap = new Map;
        this.PropertyLowerBoundMap = new Map
    }
    GetEntity(t)
    {
        return this.HNu.get(t)
    }
    GetAllEntities(e)
    {
        e.length = 0;
        this.HNu.forEach(t =>
        {
            e.push(t)
        })
    }
    TryAddEntity(t)
    {
        var e;
        return t && t.IsValid() ? (e = t.Uid; this.HNu.has(e) ? "实体数据已存在" : void this.HNu.set(e, t)) : "实体数据无效"
    }
    RemoveEntity(t)
    {
        var e = this.HNu.get(t);
        return e && this.HNu.delete(t), e
    }
    OnClear()
    {
        return this.HNu.clear();
        this.WeaponKscEntityMap.clear();
        this.DamageMap.clear();
        this.GoldNum = 0;
        this.PropertyUpperBoundMap.clear();
        this.PropertyLowerBoundMap.clear(), !0
    }
}(exports.PotatoSubModel = PotatoSubModel).HitContextTextDaPath = "/Game/Aki/Data/SimpleCombat/3_4Potato/KSC_DA_HitContextText_PTT.KSC_DA_HitContextText_PTT";
PotatoSubModel.BulletDtPath = "/Game/Aki/Data/SimpleCombat/3_4Potato/CDT_KuroBulletData_PTT.CDT_KuroBulletData_PTT";
//# sourceMappingURL=PotatoSubModel.js.map
