"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleDevelopRoleData = void 0;
const MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
RoleDevelopUtil_1 = require("../RoleDevelopUtil");
RoleDevelopRoleBaseData_1 = require("./RoleDevelopRoleBaseData");
class RoleDevelopRoleData extends RoleDevelopRoleBaseData_1.RoleDevelopRoleBaseData
{
    GetRoleType()
    {
        return 0
    }
    h9d()
    {
        return ModelManager_1.ModelManager.RoleModel.GetRoleDataById(this.Id)
    }
    nVp()
    {
        return ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Id)
    }
    FUu()
    {
        return ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.Id)
    }
    GetCultivateProject()
    {
        return RoleDevelopUtil_1.RoleDevelopUtil.GetCultivateProject(this.Id)
    }
    GetName()
    {
        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(this.FUu().Name)
    }
    GetElementId()
    {
        return this.FUu().ElementId
    }
    GetRoleIconPath()
    {
        if (RoleDevelopUtil_1.RoleDevelopUtil.IsHotRole(this.Id) && (2 === ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(this.Id).TypeId && RoleDevelopUtil_1.RoleDevelopUtil.IsRoleInProspectTime(this.Id))) return ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(this.Id).RoleHeadIcon;
        var e = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinDataByRoleId(this.Id);
        return (void 0 !== e ? e.GetRoleSkinConfig() : this.FUu()).RoleHeadIconLarge
    }
    GetRoleIllustrationPath()
    {
        if (RoleDevelopUtil_1.RoleDevelopUtil.IsHotRole(this.Id) && (2 === ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(this.Id).TypeId && RoleDevelopUtil_1.RoleDevelopUtil.IsRoleInProspectTime(this.Id))) return ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(this.Id).FormationRoleCard;
        var e = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinDataByRoleId(this.Id);
        return (void 0 !== e ? e.GetRoleSkinConfig() : this.FUu()).FormationRoleCard
    }
    GetRoleCircleIconPath()
    {
        if (RoleDevelopUtil_1.RoleDevelopUtil.IsHotRole(this.Id) && (2 === ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(this.Id).TypeId && RoleDevelopUtil_1.RoleDevelopUtil.IsRoleInProspectTime(this.Id))) return ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(this.Id).RoleHeadIconSmall;
        var e = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinDataByRoleId(this.Id);
        return (void 0 !== e ? e.GetRoleSkinConfig() : this.FUu()).RoleHeadIconCircle
    }
    GetRoleSmallIconPath()
    {
        if (RoleDevelopUtil_1.RoleDevelopUtil.IsHotRole(this.Id) && (2 === ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(this.Id).TypeId && RoleDevelopUtil_1.RoleDevelopUtil.IsRoleInProspectTime(this.Id))) return ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(this.Id).RoleHeadIconSmall;
        var e = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinDataByRoleId(this.Id);
        return (void 0 !== e ? e.GetRoleSkinConfig() : this.FUu()).RoleHeadIcon
    }
    GetKeyProperty()
    {
        return ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(this.Id).KeyProperty
    }
    GetRoleLevel()
    {
        return this.nVp() ? this.h9d().GetLevelData().GetLevel() : 1
    }
    GetRoleBreachLevel()
    {
        return this.nVp() ? this.h9d().GetLevelData().GetBreachLevel() : 0
    }
    GetRoleExp()
    {
        return this.nVp() ? this.h9d().GetLevelData().GetExp() : 0
    }
    IsRoleMaxLevel()
    {
        return !!this.nVp() && this.h9d().GetLevelData().GetRoleIsMaxLevel()
    }
    IsRoleNeedBreakUp()
    {
        return !this.nVp() || this.h9d().GetLevelData().GetRoleNeedBreakUp()
    }
    GetRoleTargetLevel()
    {
        return this.GetCultivateProject().RoleLevel
    }
    GetRoleTargetBreachLevel()
    {
        return this.GetCultivateProject().RoleBreachLevel
    }
    GetWeaponType()
    {
        return ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(this.Id).WeaponType
    }
    GetWeaponInstance()
    {
        if (this.nVp()) return ModelManager_1.ModelManager.WeaponModel.GetWeaponInstanceByRoleId(this.Id)
    }
    GetWeaponName()
    {
        var e = this.GetWeaponInstance();
        return e ? ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(e.GetItemId()).WeaponName : ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevWeaponItemConfig(this.GetWeaponType()).WeaponTypeDescribe
    }
    GetWeaponLevel()
    {
        var e = this.GetWeaponInstance();
        return e ? e.GetLevel() : 0
    }
    GetWeaponBreachLevel()
    {
        var e = this.GetWeaponInstance();
        return e ? e.GetBreachLevel() : 0
    }
    GetWeaponExp()
    {
        var e = this.GetWeaponInstance();
        return e ? e.GetExp() : 0
    }
    GetWeaponTargetLevel()
    {
        return this.GetCultivateProject().WeaponLevel
    }
    GetWeaponTargetBreachLevel()
    {
        let e = this.GetCultivateProject().WeaponBreachLevel;
        var t = this.GetWeaponInstance();
        return t && (t = t.GetWeaponConfig()) && (t = ModelManager_1.ModelManager.WeaponModel.GetWeaponBreachMaxLevel(t.BreachId); e = Math.min(e, t)), e
    }
    IsWeaponMaxLevel()
    {
        var e = this.GetWeaponInstance();
        return !!e && e.GetLevel() >= e.GetMaxLevel()
    }
    IsWeaponNeedBreakUp()
    {
        var e = this.GetWeaponInstance();
        return !!e && e.GetBreachLevel() < this.GetWeaponTargetBreachLevel()
    }
    GetPhantomIdList()
    {
        return ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Id) ? ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(this.Id).GetIncrIdList() : []
    }
    CanDevelopPhantom()
    {
        return ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Id)
    }
    GetRecommendPhantomSuits(e, t)
    {
        var r = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleFetterRecommendInfo(this.Id);
        if (!r) return [];
        RoleDevelopUtil_1.RoleDevelopUtil.SortVisionFetterRecommendInfo(r);
        e = e ?? RoleDevelopUtil_1.RoleDevelopUtil.GetDefaultRecommendPlanId(this.Id);
        return RoleDevelopUtil_1.RoleDevelopUtil.CreatePhantomSuitDataList(this.Id, r, e, t)
    }
    GetRecommendPlanId()
    {
        if (ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId === this.Id)
        {
            var e = ModelManager_1.ModelManager.RoleDevelopModel.SelectPlanId;
            if (0 !== e) return e
        }
        return RoleDevelopUtil_1.RoleDevelopUtil.GetDefaultRecommendPlanId(this.Id)
    }
    GetRecommendFirstVisionMonsterId()
    {
        var e = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleFetterRecommendInfo(this.Id);
        if (!e || 0 === e.length) return 0;
        if (RoleDevelopUtil_1.RoleDevelopUtil.SortVisionFetterRecommendInfo(e), ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId !== this.Id) return e[0].GetMainPhantomList()[0]?.GetMonsterId() ?? 0;
        const t = this.GetRecommendPlanId();
        e = (e.find(e => e.GetPlanId() === t) ?? e.find(e => e.GetRecommendFetterGroupId() === t) ?? e[0]).GetMainPhantomList();
        const r = ModelManager_1.ModelManager.RoleDevelopModel.SelectFirstVisionMonsterId;
        return 0 !== r && e.some(e => e.GetMonsterId() === r) ? r : e[0]?.GetMonsterId() ?? 0
    }
}
exports.RoleDevelopRoleData = RoleDevelopRoleData;
//# sourceMappingURL=RoleDevelopRoleData.js.map
