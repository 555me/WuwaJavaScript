"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleRobotData = void 0;
const ConfigCommon_1 = require("../../../../Core/Config/ConfigCommon");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
AttributeModel_1 = require("../../Attribute/AttributeModel");
PhantomTrialBattleData_1 = require("../../Phantom/PhantomBattle/Data/PhantomTrialBattleData");
WeaponTrialData_1 = require("../../Weapon/Data/WeaponTrialData");
SkillNodeDataInfo_1 = require("./Module/DataInfo/SkillNodeDataInfo");
RoleDataBase_1 = require("./RoleDataBase");
class RoleRobotData extends RoleDataBase_1.RoleDataBase
{

    constructor(a)
    {

        super(a);
        this.r_o = void 0;
        this.SetDefaultData()
    }
    SetDefaultData()
    {

        this.n_o();
        this.s_o();
        this.a_o();
        this.h_o();
        this.l_o();
        this.Cbl()
    }
    n_o()
    {

        var a = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(this.Id);
        e = this.GetLevelData();
        t = (e.SetLevel(a.Level); this.GetRoleConfig());
        for (const r of ConfigManager_1.ConfigManager.RoleConfig.GetRoleBreachList(t.BreachId))
            if (a.Level <= r.MaxLevel)
            {

                e.SetBreachLevel(r.BreachLevel);
                break
            }
    }
    s_o()
    {

        var a = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(this.Id);
        e = this.GetSkillData();
        t = this.GetRoleConfig().SkillId;
        r = this.GetRoleId();
        i = ModelManager_1.ModelManager.RoleModel.ClientCheckRoleIsUpgradeLightMainRole(r);
        for (const l of e.GetSkillList())
        {

            var n = this.__o(l.Id);
            n = n < a.UnlockSkillLevel ? n : a.UnlockSkillLevel;
            o = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNodeByGroupIdAndSkillId(t, l.Id);
            (o || i) && (3 === o?.NodeType ? e.SetSkillLevel(l.Id, 0) : e.SetSkillLevel(l.Id, n); e.SetSkillReferenceMapBySkillId(l.Id))
        }
        var s = new Map;
        for (const _ of a.UnlockSkillNodeList) this.z8g(t, _, s);
        this.z8g(t, 8, s);
        this.z8g(t, 17, s);
        e.SetSkillNodeStateData(s)
    }
    z8g(a, e, t)
    {

        var a = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNodeByGroupIdAndIndex(a, e);
        e = a?.NodeType;
        4 !== e && 3 !== e || (e = a.Id; a = new SkillNodeDataInfo_1.SkillNodeDataInfo(e, !0, a.SkillId), t.set(e, a))
    }
    __o(a)
    {

        a = ConfigCommon_1.ConfigCommon.ToList(ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillLevelConfigList(a)), a.sort((a, e) => a.Id - e.Id);
        a = a[a.length - 1];
        return a.SkillId
    }
    a_o()
    {

        var a = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(this.Id);
        this.GetResonanceData().SetResonantChainGroupIndex(a.ResonanceLevel)
    }
    h_o()
    {

        var a = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(this.Id);
        this.r_o = new WeaponTrialData_1.WeaponTrialData;
        this.r_o.SetTrialId(a.TrailWeapon);
        this.r_o.SetRoleId(this.Id)
    }
    l_o()
    {

        var t = this.GetPhantomData();
        r = (t.SetIsTrial(!0), ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(this.Id));
        for (let a = 0; e = r.PhantomEquipList.length; a < e;
            ++a)
        {

            var i = r.PhantomEquipList[a];
            n = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetTrialPhantomPropConfig(i.Item2);
            o = new PhantomTrialBattleData_1.PhantomTrialBattleData;
            o.SetIncId(PhantomTrialBattleData_1.PhantomTrialBattleData.GenerateLocalUniqueId(this.GetRoleId(), a));
            o.SetConfigId(i.Item1);
            o.SetPhantomLevel(n.Level);
            o.SetSlotIndex(a);
            o.SetFetterGroupId(n.FetterGroupId);
            for (const g of n.MainProps)
            {

                var s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetTrailPhantomPropItemById(g);
                l = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomGrowthValueByGrowthIdAndLevel(n.MainPropGrowth, n.Level);
                l = AttributeModel_1.TipsDataTool.GetAttributeValue(s.Value, l, !1);
                o.SetMainPropValue(s.Id, l, s.IsRatio)
            }
            for (const h of n.SubPropList)
            {

                var _ = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetTrailPhantomPropItemById(h);
                o.SetSubPropValue(_.Id, _.Value, _.IsRatio)
            }
            t.SetDataMap(a, o), ModelManager_1.ModelManager.PhantomBattleModel.SetRobotPhantomData(o.GetIncrId(), o)
        }
    }
    Cbl()
    {

        var a = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(this.Id);
        0 < a.RoleSkin && this.SetRoleSkinId(a.RoleSkin)
    }
    GetRoleId()
    {

        return ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(this.Id).ParentId
    }
    IsTrialRole()
    {

        return !0
    }
    GetName(a)
    {

        return ConfigManager_1.ConfigManager.RoleConfig.GetRoleName(this.GetRoleConfig().Name)
    }
    SetName(a)
    {

        this.Name = a
    }
    CanChangeName()
    {

        return !1
    }
    GetWeaponData()
    {

        return this.r_o
    }
    IsOnlineRole()
    {

        return !1
    }
    GetRoleCreateTime()
    {

        return 0
    }
    GetIsNew()
    {

        return !1
    }
    CanEditInFormation()
    {

        return !1
    }
    IsVisibleInFormation()
    {

        return !1
    }
    GetTrialRoleId()
    {

        return this.Id
    }
}
exports.RoleRobotData = RoleRobotData;
//# sourceMappingURL=RoleRobotData.js.map
