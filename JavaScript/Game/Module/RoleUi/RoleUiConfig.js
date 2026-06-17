"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleConfig = void 0;
const Log_1 = require("../../../Core/Common/Log");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
AutoRoleById_1 = require("../../../Core/Define/ConfigQuery/AutoRoleById");
MainRoleConfigAll_1 = require("../../../Core/Define/ConfigQuery/MainRoleConfigAll");
MainRoleConfigByGender_1 = require("../../../Core/Define/ConfigQuery/MainRoleConfigByGender");
MainRoleConfigById_1 = require("../../../Core/Define/ConfigQuery/MainRoleConfigById");
MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang");
OrnamentAll_1 = require("../../../Core/Define/ConfigQuery/OrnamentAll");
OrnamentById_1 = require("../../../Core/Define/ConfigQuery/OrnamentById");
RoleAnimAudioByRoleId_1 = require("../../../Core/Define/ConfigQuery/RoleAnimAudioByRoleId");
RoleBodyById_1 = require("../../../Core/Define/ConfigQuery/RoleBodyById");
RoleBreachByBreachGroupId_1 = require("../../../Core/Define/ConfigQuery/RoleBreachByBreachGroupId");
RoleBreachByBreachGroupIdAndBreachLevel_1 = require("../../../Core/Define/ConfigQuery/RoleBreachByBreachGroupIdAndBreachLevel");
RoleExpItemAll_1 = require("../../../Core/Define/ConfigQuery/RoleExpItemAll");
RoleExpItemById_1 = require("../../../Core/Define/ConfigQuery/RoleExpItemById");
RoleInfoAll_1 = require("../../../Core/Define/ConfigQuery/RoleInfoAll");
RoleInfoById_1 = require("../../../Core/Define/ConfigQuery/RoleInfoById");
RoleInfoByRoleType_1 = require("../../../Core/Define/ConfigQuery/RoleInfoByRoleType");
RoleInfoLangByRoleId_1 = require("../../../Core/Define/ConfigQuery/RoleInfoLangByRoleId");
RoleLevelConsumeByConsumeGroupIdAndLevel_1 = require("../../../Core/Define/ConfigQuery/RoleLevelConsumeByConsumeGroupIdAndLevel");
RoleMorphByRoleId_1 = require("../../../Core/Define/ConfigQuery/RoleMorphByRoleId");
RoleQualityInfoById_1 = require("../../../Core/Define/ConfigQuery/RoleQualityInfoById");
RoleTagAll_1 = require("../../../Core/Define/ConfigQuery/RoleTagAll");
RoleTagById_1 = require("../../../Core/Define/ConfigQuery/RoleTagById");
RoleTrainingDegreeByDifficultyLevel_1 = require("../../../Core/Define/ConfigQuery/RoleTrainingDegreeByDifficultyLevel");
SkillBranchById_1 = require("../../../Core/Define/ConfigQuery/SkillBranchById");
TrialRoleInfoByGroupId_1 = require("../../../Core/Define/ConfigQuery/TrialRoleInfoByGroupId");
TrialRoleInfoById_1 = require("../../../Core/Define/ConfigQuery/TrialRoleInfoById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
RoleDefine_1 = require("./RoleDefine");
RoleUtils_1 = require("./RoleUtils");
class RoleConfig extends ConfigBase_1.ConfigBase
{

    constructor()
    {

        super(...arguments);
        this.Gdo = new Map
    }
    GetRoleName(e)
    {

        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e)
    }
    LimitStringCount()
    {

        return CommonParamById_1.configCommonParamById.GetIntConfig("character_name_def_limit")
    }
    GetRoleResonanceGrowthDescribe(e)
    {

        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e)
    }
    GetRoleConfig(e)
    {

        if (0 !== e) return e = this.GetBaseRoleId(e), RoleInfoById_1.configRoleInfoById.GetConfig(e)
    }
    GetRoleMorphConfig(e, r, o)
    {

        e = RoleMorphByRoleId_1.configRoleMorphByRoleId.GetConfigList(e);
        if (e && !(e.length <= 0)) return e.find(e => e.Morph === o && e.SkinId === r)
    }
    GetRoleMorphConfigList(e, r)
    {

        e = RoleMorphByRoleId_1.configRoleMorphByRoleId.GetConfigList(e);
        if (e && !(e.length <= 0)) return e.filter(e => e.SkinId === r)
    }
    GetAutoRoleConfig(e)
    {

        e = this.GetBaseRoleId(e);
        return AutoRoleById_1.configAutoRoleById.GetConfig(e)
    }
    GetBaseRoleId(r)
    {

        let o = r;
        if (this.IsTrialRole(r))
        {

            let e = this.GetTrialRoleConfigByGroupId(r);
            e = e || this.GetTrialRoleConfig(r);
            o = e?.ParentId ?? 0
        }
        return o
    }
    IsTrialRole(e)
    {

        return e > RoleDefine_1.ROBOT_DATA_MIN_ID
    }
    GetRoleHeadIcon(e; r = !1)
    {

        e = this.GetRoleConfig(e);
        return r ? e.RoleHeadIconBig : e.RoleHeadIcon
    }
    GetRoleTrialGroupId(o)
    {

        o = TrialRoleInfoByGroupId_1.configTrialRoleInfoByGroupId.GetConfigList(o);
        if (o && !(o.length <= 0))
        {

            var n;
            l = ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel;
            let e = void 0;
            r = l - o[0].WorldLevel;
            for (const i of o)
            {

                if (i.WorldLevel === l) return i;
                i.WorldLevel > l || (n = l - i.WorldLevel) <= r && (r = n; e = i)
            }
            return e
        }
    }
    GetGenderRoleTrialByGroupId(o)
    {

        o = TrialRoleInfoByGroupId_1.configTrialRoleInfoByGroupId.GetConfigList(o);
        if (o && !(o.length <= 0))
        {

            var n = this.ar1();
            l = ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel;
            let e = void 0;
            r = l - o[0].WorldLevel;
            for (const t of o)
            {

                var i = t.Gender;
                if (!(0 <= i && n !== i))
                {

                    if (t.WorldLevel === l) return t;
                    t.WorldLevel > l || (i = l - t.WorldLevel) <= r && (r = i; e = t)
                }
            }
            return e
        }
    }
    GetDamageConfig(e)
    {

        return ModelManager_1.ModelManager.DamageModel?.GetDamageConfigById(e)
    }
    GetRoleBreachList(e)
    {

        return RoleBreachByBreachGroupId_1.configRoleBreachByBreachGroupId.GetConfigList(e)
    }
    GetRoleBreachConfig(e, r)
    {

        return RoleBreachByBreachGroupIdAndBreachLevel_1.configRoleBreachByBreachGroupIdAndBreachLevel.GetConfig(e, r)
    }
    GetRoleExpItemList()
    {

        return RoleExpItemAll_1.configRoleExpItemAll.GetConfigList()
    }
    GetRoleExpItemExp(e)
    {

        return RoleExpItemById_1.configRoleExpItemById.GetConfig(e)?.BasicExp
    }
    GetRolePerformanceDelayTime()
    {

        return CommonParamById_1.configCommonParamById.GetIntConfig("action_stand_show_time")
    }
    GetRoleHuluModelId()
    {

        return CommonParamById_1.configCommonParamById.GetIntConfig("role_panel_using_model")
    }
    GetRoleAudioMap(e)
    {

        return RoleAnimAudioByRoleId_1.configRoleAnimAudioByRoleId.GetConfigList(e)
    }
    GetRoleList()
    {

        return RoleInfoAll_1.configRoleInfoAll.GetConfigList()
    }
    GetRoleListByType(e)
    {

        return RoleInfoByRoleType_1.configRoleInfoByRoleType.GetConfigList(e)
    }
    GetResonAnimationInterval()
    {

        return CommonParamById_1.configCommonParamById.GetIntConfig("role_reson_animation_interval")
    }
    GetRoleLevelUpSuccessDelayTime()
    {

        return CommonParamById_1.configCommonParamById.GetIntConfig("RoleLevelUpSuccessDelayTime")
    }
    GetRoleBreachSuccessDelayTime()
    {

        return CommonParamById_1.configCommonParamById.GetIntConfig("RoleBreachSuccessDelayTime")
    }
    GetWeaponLevelUpSuccessDelayTime()
    {

        return CommonParamById_1.configCommonParamById.GetIntConfig("WeaponLevelUpSuccessDelayTime")
    }
    GetWeaponBreachDaDelayTime()
    {

        return CommonParamById_1.configCommonParamById.GetIntConfig("WeaponBreachChangeDelay")
    }
    GetRoleElementSwitchDelayTime()
    {

        return CommonParamById_1.configCommonParamById.GetIntConfig("RoleElementSwitchDelayTime")
    }
    GetRoleElementTransferFunctionId()
    {

        return CommonParamById_1.configCommonParamById.GetIntConfig("RoleElementTransferFunctionId")
    }
    GetRoleGenderSwitchDelayTime()
    {

        return CommonParamById_1.configCommonParamById.GetIntConfig("RoleGenderSwitchDelayTime")
    }
    GetRoleLevelConsume(e, r)
    {

        return RoleLevelConsumeByConsumeGroupIdAndLevel_1.configRoleLevelConsumeByConsumeGroupIdAndLevel.GetConfig(e, r)
    }
    GetRoleQualityInfo(e)
    {

        return RoleQualityInfoById_1.configRoleQualityInfoById.GetConfig(e)
    }
    GetTrialRoleConfig(e)
    {

        return TrialRoleInfoById_1.configTrialRoleInfoById.GetConfig(e)
    }
    GetTrialRoleConfigByGroupId(e)
    {

        return this.GetGenderRoleTrialByGroupId(e)
    }
    GetTrialRoleIdConfigByGroupId(e)
    {

        var r = this.GetGenderRoleTrialByGroupId(e);
        return r ? r.Id : e
    }
    GetRoleTrainingDegreeConfig(e)
    {

        return RoleTrainingDegreeByDifficultyLevel_1.configRoleTrainingDegreeByDifficultyLevel.GetConfig(e)
    }
    GetMainRoleByGender(e)
    {

        return MainRoleConfigByGender_1.configMainRoleConfigByGender.GetConfigList(e)
    }
    GetMainRoleById(e)
    {

        return MainRoleConfigById_1.configMainRoleConfigById.GetConfig(e)
    }
    GetAllMainRoleConfig()
    {

        return MainRoleConfigAll_1.configMainRoleConfigAll.GetConfigList()
    }
    GetRoleTagConfig(e)
    {

        return RoleTagById_1.configRoleTagById.GetConfig(e)
    }
    GetAllRoleTagList()
    {

        const r = [];
        var e = this.GetAllRoleTagConfig();
        const o = [];
        return e.forEach(e =>
        {

            o.push(e)
        }), o.sort((e, r) => e.SortId - r.SortId), o.forEach(e =>
        {

            r.push(e.Id)
        }), r
    }
    GetAllRoleTagConfig()
    {

        return RoleTagAll_1.configRoleTagAll.GetConfigList()
    }
    OnClear()
    {

        return this.Gdo.clear(), !0
    }
    GetSkillBranchConfigById(e)
    {

        return SkillBranchById_1.configSkillBranchById.GetConfig(e)
    }
    GetRoleBranchIds(e)
    {

        e = RoleUtils_1.RoleUtils.IsTrialRole(e) ? RoleUtils_1.RoleUtils.GetTrailRoleRealRoleId(e) : e;
        return this.GetRoleConfig(e).SkillBranchIds
    }
    GetRoleBranchList(e)
    {

        var r = [];
        for (const n of this.GetRoleBranchIds(e))
        {

            var o = this.GetSkillBranchConfigById(n);
            o && r.push(o)
        }
        return r
    }
    GetRoleDefaultBranch(e)
    {

        if (RoleUtils_1.RoleUtils.IsTrialRole(e))
        {

            var r = this.GetTrialRoleConfig(e);
            if (r.DefaultSkillBranchId) return r.DefaultSkillBranchId
        }
        return this.GetRoleConfig(e).DefaultSkillBranchId
    }
    GetSkillBranchSwitchSuccessKey()
    {

        return CommonParamById_1.configCommonParamById.GetStringConfig("SkillBranchSwitchSuccessTipsKey")
    }
    GetSkillNodeBranchIds(e)
    {

        return ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(e).SkillBranchIds
    }
    GetSkillNodeBranchList(e)
    {

        var r = [];
        for (const n of this.GetSkillNodeBranchIds(e))
        {

            var o = this.GetSkillBranchConfigById(n);
            o && r.push(o)
        }
        return r
    }
    GetSkillBranchActivatedDescKey()
    {

        return CommonParamById_1.configCommonParamById.GetStringConfig("SkillBranchActivatedDescKey")
    }
    GetOrnamentConfig(e)
    {

        var r = OrnamentById_1.configOrnamentById.GetConfig(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("RoleOrnament", 97, "饰品配置为空", ["Id", e]), r
    }
    GetAllOrnamentConfig()
    {

        return OrnamentAll_1.configOrnamentAll.GetConfigList() ?? []
    }
    ar1()
    {

        var e = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        return 0 === e ? 0 : 1 === e ? 1 : -1
    }
    GetRoleLangStateGroup(e)
    {

        e = RoleInfoLangByRoleId_1.configRoleInfoLangByRoleId.GetConfig(e);
        return e ? e.StateGroupName : ""
    }
    GetRoleBodyConfig(e)
    {

        e = this.GetRoleConfig(e);
        return RoleBodyById_1.configRoleBodyById.GetConfig(e.RoleBody)
    }
}
exports.RoleConfig = RoleConfig;
//# sourceMappingURL=RoleUiConfig.js.map
