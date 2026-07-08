"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PotatoEntityModelBuilder = exports.PotatoActivityEntityModel = exports.PotatoEntityModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
Pool_1 = require("../../../Core/Container/Pool");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
ENTITY_POOL_SIZE = 100;
class PotatoEntityBaseModel
{
    static BuildModel(t, i)
    {}
    static Clear()
    {}
}
class PotatoEntityModel extends PotatoEntityBaseModel
{
    constructor()
    {
        super(...arguments);
        this.EntityType = 0;
        this.Uid = 0;
        this.OwnerId = 0;
        this.TemplateId = 0;
        this.CombatId = 0;
        this.SubTypeId = 0;
        this.PrefabPath = void 0;
        this.AssetPath = void 0;
        this.PropertyId = 0;
        this.SplineId = void 0;
        this.BuffIdLayers = void 0;
        this.AttributeMap = void 0;
        this.Position = Vector_1.Vector.Create(0, 0, 0);
        this.Rotation = Rotator_1.Rotator.Create(0, 0, 0)
    }
    static BuildModel(i, o)
    {
        if (o.has("sEu"))
        {
            let t = this.NNu.Get();
            return (t = t || this.NNu.Create()).InitFromProto(i, o), t
        }
    }
    static Clear()
    {
        this.NNu.Clear()
    }
    InitFromProto(t, i)
    {
        i = i.get("sEu").sEu;
        this.Uid = MathUtils_1.MathUtils.LongToNumber(t.s5n);
        this.OwnerId = MathUtils_1.MathUtils.LongToNumber(t.JE_);
        this.TemplateId = t.v9n;
        this.CombatId = 0;
        this.SubTypeId = i.aEu;
        this.PrefabPath = void 0;
        this.AssetPath = void 0;
        this.PropertyId = 0;
        this.SplineId = i.eKn;
        this.BuffIdLayers = i.JHu;
        this.AttributeMap = i.vGd;
        i = t.l8n, i && this.Position.Set(i.X, i.Y, i.Z);
        i = t._8n;
        i && this.Rotation.Set(i.Pitch, i.Yaw, i.Roll)
    }
    Update(t)
    {
        this.Uid = t.Uid;
        this.OwnerId = t.OwnerId;
        this.TemplateId = t.TemplateId;
        this.CombatId = t.CombatId;
        this.SubTypeId = t.SubTypeId;
        this.PrefabPath = t.PrefabPath;
        this.AssetPath = t.AssetPath;
        this.PropertyId = t.PropertyId;
        this.SplineId = t.SplineId;
        this.BuffIdLayers = t.BuffIdLayers;
        this.AttributeMap = t.AttributeMap;
        this.Position.Set(t.Position.X, t.Position.Y, t.Position.Z);
        this.Rotation.Set(t.Rotation.Pitch, t.Rotation.Yaw, t.Rotation.Roll)
    }
    IsValid()
    {
        return 0 < this.Uid
    }
    Reset()
    {
        this.Uid = 0;
        this.OwnerId = 0;
        this.TemplateId = 0;
        this.CombatId = 0;
        this.SubTypeId = 0;
        this.PrefabPath = void 0;
        this.AssetPath = void 0;
        this.PropertyId = 0;
        this.SplineId = void 0;
        this.BuffIdLayers = void 0;
        this.AttributeMap = void 0;
        this.Position.Set(0, 0, 0);
        this.Rotation.Set(0, 0, 0)
    }
    Release()
    {
        this.Reset(), PotatoEntityModel.NNu.Put(this)
    }
    Clone()
    {
        let t = PotatoEntityModel.NNu.Get();
        return (t = t || PotatoEntityModel.NNu.Create()).Update(this), t
    }
}(exports.PotatoEntityModel = PotatoEntityModel).NNu = new Pool_1.Pool(ENTITY_POOL_SIZE, () => new PotatoEntityModel);
class PotatoActivityEntityModel extends PotatoEntityModel
{
    constructor()
    {
        super(...arguments);
        this.ConfigId = 0;
        this.DeathType = 0;
        this.BuffRadius = 0;
        this.BuffIds = void 0;
        this.SpawnIds = void 0;
        this.PolluteRadius = 0;
        this.IncId = 0;
        this.SpawnConfigId = 0;
        this.SpawnConfigGroupIndex = 0
    }
    static InitFromConfigId(t)
    {
        let i = this.fAd.Get();
        return (i = i || this.fAd.Create()).ConfigId = t, i
    }
    static BuildModel(i, o)
    {
        if (o.has("sEu") && o.has("hwd") && o.get("hwd").hwd)
        {
            let t = this.fAd.Get();
            return (t = t || this.fAd.Create()).InitFromProto(i, o), t
        }
    }
    static Clear()
    {
        this.fAd.Clear()
    }
    InitFromProto(t, i)
    {
        super.InitFromProto(t, i);
        t = i.get("hwd").hwd;
        this.ConfigId = t.v9n, t.ncC ? (this.EntityType = 1; this.DeathType = 0; this.BuffRadius = 0; this.BuffIds = void 0; this.SpawnIds = void 0; this.PolluteRadius = 0; this.SpawnConfigId = t.ncC.Hl0 ?? 0; this.SpawnConfigGroupIndex = t.ncC.Iv0 ?? 0) : t.icC ? this.EntityType = 2 : t.ocC ? (this.EntityType = 3; this.IncId = t.ocC.w5n) : t.rcC ? this.EntityType = 4 : t.HvC && (this.EntityType = 5), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 17, "[Potato]InitFromProto", ["creatureId";
this.Uid], ["EntityType";
this.EntityType])
    }
    Update(t)
    {
        super.Update(t);
        this.ConfigId = t.ConfigId;
        this.DeathType = t.DeathType;
        this.BuffRadius = t.BuffRadius;
        this.BuffIds = t.BuffIds;
        this.SpawnIds = t.SpawnIds;
        this.PolluteRadius = t.PolluteRadius;
        this.SpawnConfigId = t.SpawnConfigId;
        this.SpawnConfigGroupIndex = t.SpawnConfigGroupIndex
    }
    Reset()
    {
        super.Reset();
        this.ConfigId = 0;
        this.DeathType = 0;
        this.BuffRadius = 0;
        this.BuffIds = void 0;
        this.SpawnIds = void 0;
        this.PolluteRadius = 0;
        this.SpawnConfigId = 0;
        this.SpawnConfigGroupIndex = 0
    }
    Release()
    {
        this.Reset(), PotatoActivityEntityModel.fAd.Put(this)
    }
    Clone()
    {
        let t = PotatoActivityEntityModel.fAd.Get();
        return (t = t || PotatoActivityEntityModel.fAd.Create()).Update(this), t
    }
}(exports.PotatoActivityEntityModel = PotatoActivityEntityModel).fAd = new Pool_1.Pool(ENTITY_POOL_SIZE, () => new PotatoActivityEntityModel);
class PotatoEntityModelBuilder
{
    static Get(t, i)
    {
        for (const s of this.jNu)
        {
            var o = s.BuildModel(t, i);
            if (o) return o
        }
    }
    static Clear()
    {
        for (const t of this.jNu) t.Clear()
    }
}(exports.PotatoEntityModelBuilder = PotatoEntityModelBuilder).jNu = [PotatoActivityEntityModel, PotatoEntityModel];
//# sourceMappingURL=PotatoEntityModel.js.map
