"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseBattleSkillData = void 0;
const CommonDefine_1 = require("../../../../../Core/Define/CommonDefine");
InputEnums_1 = require("../../../../Input/InputEnums");
TDPlayerController_1 = require("../../../../KuroSimpleCombat/TD/TDPlayer/TDPlayerController");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine");
BattleSkillDataBase_1 = require("../../Data/BattleSkillDataBase");
class TrapDefenseBattleSkillData extends BattleSkillDataBase_1.BattleSkillDataBase
{

    constructor()
    {

        super(...arguments);
        this.LongPressTime = 0;
        this.Config = void 0;
        this.EntityHandle = void 0;
        this.GameplayTagComponent = void 0;
        this.CharacterSkillCdComponent = void 0;
        this.SkillTexturePath = void 0;
        this.IsEnableInternal = !0;
        this._hd = !1
    }
    OnInitData()
    {

        var t;
        this.Config = this.GetSkillDataConfig(this.GetActionName());
        this.EntityHandle = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        this.EntityHandle && (t = this.EntityHandle.Entity; this.GameplayTagComponent = t.GetComponent(220); this.CharacterSkillCdComponent = t.GetComponent(223));
        this.Config && this.InitSkill()
    }
    InitSkill()
    {

        this.RefreshSkillTexturePath()
    }
    GetSkillDataConfig(t)
    {

        var e = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetTrapDefenseSkillButtonConfigByType(1);
        if (e)
            for (const i of e)
                if (i.ActionName === t) return i
    }
    RefreshSkillTexturePath()
    {

        this.Config && (this.SkillTexturePath = this.Config.SkillIcon)
    }
    GetSkillTexturePath()
    {

        return this.SkillTexturePath
    }
    RefreshLongPressTime()
    {

        this.Config && (this.LongPressTime = this.Config.LongPressTime / CommonDefine_1.MILLIONSECOND_PER_SECOND)
    }
    GetLongPressTime()
    {

        return this.LongPressTime
    }
    GetIsLongPressControlCamera()
    {

        return !!this.Config && this.Config.IsLongPressControlCamera
    }
    GetActionType()
    {

        return this.Config ? this.Config.ButtonType : InputEnums_1.EInputAction.None
    }
    GetButtonType()
    {

        return this.Config ? this.Config.ButtonType : 0
    }
    IsEnable()
    {

        return this.IsEnableInternal
    }
    SetEnable(t)
    {

        this.IsEnableInternal = t
    }
    SetVisible(t)
    {

        this.IsVisibleInternal = t
    }
    RefreshSkillCd()
    {

        if (this.CharacterSkillCdComponent)
        {

            var t = this.GetGroupSkillCdInfo();
            if (!t || t.RemainingCount <= 0) return void(this.IsEnableInternal = !1)
        }
        this.IsEnableInternal = !0
    }
    SetIsBuilding(t)
    {

        this._hd = t
    }
    IsCdVisible()
    {

        var t;
        return !this._hd && !!(t = TDPlayerController_1.TowerDefensePlayerController.GetFollowerProxyId()) && 1 === ConfigManager_1.ConfigManager.TrapDefenseConfig.GetAuxiliaryById(t)?.CDSkill
    }
    GetSkillIconName()
    {

        if (this.Config && (this.GetActionName() !== InputMappingsDefine_1.actionMappings.塔防射击 || this._hd)) return this.Config.Name
    }
}
exports.TrapDefenseBattleSkillData = TrapDefenseBattleSkillData;
//# sourceMappingURL=TrapDefenseBattleSkillData.js.map
