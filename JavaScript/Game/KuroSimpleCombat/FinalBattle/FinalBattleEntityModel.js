"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FinalBattleEntityModelBuilder = exports.FinalBattleEntityModel = void 0;
const Pool_1 = require("../../../Core/Container/Pool");
GPUMonsterById_1 = require("../../../Core/Define/ConfigQuery/GPUMonsterById");
GPURoleById_1 = require("../../../Core/Define/ConfigQuery/GPURoleById");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
ENTITY_POOL_SIZE = 100;
class FinalBattleEntityModel
{
    constructor()
    {
        this.EntityType = 1;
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
        this.Rotation = Rotator_1.Rotator.Create(0, 0, 0);
        this.ConfigId = 0
    }
    static BuildModel(i, s)
    {
        if (s.has("sEu"))
        {
            let t = this.NNu.Get();
            return (t = t || this.NNu.Create()).InitFromProto(i, s), t
        }
    }
    static Clear()
    {
        this.NNu.Clear()
    }
    InitFromProto(t, i)
    {
        var s = i.get("sEu").sEu;
        i = i.get("jH0")?.jH0;
        i = (this.EntityType = 1; this.Uid = MathUtils_1.MathUtils.LongToNumber(t.s5n); this.OwnerId = MathUtils_1.MathUtils.LongToNumber(t.JE_); this.TemplateId = t.v9n; this.CombatId = 0; this.SubTypeId = s.aEu; this.PrefabPath = void 0; this.AssetPath = void 0; this.PropertyId = 0; this.SplineId = s.eKn; this.BuffIdLayers = s.JHu; this.AttributeMap = s.vGd; this.ConfigId = i?.v9n ?? 0, void 0 !== i?.$H0 ? (this.EntityType = 1; s = GPUMonsterById_1.configGPUMonsterById.GetConfig(this.ConfigId); this.PropertyId = s?.Prop ?? 0) : void 0 !== i?.WH0 && (this.EntityType = 2; s = GPURoleById_1.configGPURoleById.GetConfig(this.ConfigId); this.PropertyId = s?.Prop ?? 0), t.l8n);
        s = (i && this.Position.Set(i.X, i.Y, i.Z), t._8n);
        s && this.Rotation.Set(s.Pitch, s.Yaw, s.Roll)
    }
    Update(t)
    {
        this.EntityType = t.EntityType;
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
        this.Rotation.Set(t.Rotation.Pitch, t.Rotation.Yaw, t.Rotation.Roll);
        this.ConfigId = t.ConfigId
    }
    IsValid()
    {
        return 0 < this.Uid
    }
    Reset()
    {
        this.EntityType = 1;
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
        this.Rotation.Set(0, 0, 0);
        this.ConfigId = 0
    }
    Release()
    {
        this.Reset(), FinalBattleEntityModel.NNu.Put(this)
    }
    Clone()
    {
        let t = FinalBattleEntityModel.NNu.Get();
        return (t = t || FinalBattleEntityModel.NNu.Create()).Update(this), t
    }
}(exports.FinalBattleEntityModel = FinalBattleEntityModel).NNu = new Pool_1.Pool(ENTITY_POOL_SIZE, () => new FinalBattleEntityModel);
class FinalBattleEntityModelBuilder
{
    static Get(t, i)
    {
        return FinalBattleEntityModel.BuildModel(t, i)
    }
    static Clear()
    {
        FinalBattleEntityModel.Clear()
    }
}
exports.FinalBattleEntityModelBuilder = FinalBattleEntityModelBuilder;
//# sourceMappingURL=FinalBattleEntityModel.js.map
