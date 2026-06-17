"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SurvivorsRogueBattleSkillData = void 0;
const InputEnums_1 = require("../../../../Input/InputEnums");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine");
BattleSkillDataBase_1 = require("../../Data/BattleSkillDataBase");
class SurvivorsRogueBattleSkillData extends BattleSkillDataBase_1.BattleSkillDataBase
{

    constructor(t)
    {

        super();
        this.bSo = !0;
        this.wmo = void 0;
        this.FUd = void 0;
        this.ESo = void 0;
        this.SSo = void 0;
        this.sDe = void 0;
        this.TSo = void 0;
        this.LSo = void 0;
        this.NUd = !0;
        this.wmo = t
    }
    OnInitData()
    {

        var t;
        this.wmo && (this.sDe = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity; this.sDe && (t = this.sDe.Entity; this.LSo = t.GetComponent(223); this.TSo = t.GetComponent(45)); this.GetActionName() === InputMappingsDefine_1.actionMappings.闪避 ? (this.NUd = !1; this.ESo = this.TSo.GetSkillInfo(this.wmo)) : this.FUd = this.VUd(); this.SSo = this.LSo?.GetGroupSkillCdInfo(this.wmo))
    }
    VUd()
    {

        var t = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSkillButtonConfigByType(2);
        if (t)
        {

            var i = ModelManager_1.ModelManager.SurvivorsRogueModel.CurRoleId;
            for (const e of t)
                if (e.ActionName === this.GetActionName() && e.RoleId === i) return e
        }
    }
    RefreshSkillCd()
    {

        if (this.LSo)
        {

            var t = this.GetGroupSkillCdInfo();
            if (!t || t.RemainingCount <= 0) return void(this.bSo = !1)
        }
        this.bSo = !0
    }
    GetSkillId()
    {

        return this.wmo
    }
    GetSkillTexturePath()
    {

        return this.GetActionName() === InputMappingsDefine_1.actionMappings.闪避 ? this.ESo?.SkillIcon?.AssetPathName.toString() : this.FUd?.SkillIcon
    }
    GetActionType()
    {

        return this.FUd ? this.FUd.ButtonType : InputEnums_1.EInputAction.闪避
    }
    GetButtonType()
    {

        return this.FUd ? this.FUd.ButtonType : InputEnums_1.EInputAction.闪避
    }
    IsEnable()
    {

        return this.bSo
    }
    GetGroupSkillCdInfo()
    {

        return this.SSo
    }
    HasCdComponent()
    {

        return !0
    }
    GetSkillRemainingCoolDown()
    {

        return this.SSo ? this.SSo.CurRemainingCd : 0
    }
    IsCdVisible()
    {

        return this.NUd
    }
}
exports.SurvivorsRogueBattleSkillData = SurvivorsRogueBattleSkillData;
//# sourceMappingURL=SurvivorsRogueBattleSkillData.js.map
