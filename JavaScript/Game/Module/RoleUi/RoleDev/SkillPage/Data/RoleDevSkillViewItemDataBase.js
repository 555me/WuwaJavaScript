"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevSkillViewItemDataBase = void 0;
class RoleDevSkillViewItemDataBase
{

    constructor()
    {

        this.RoleIdInternal = 0;
        this.RoleTypeInternal = 0
    }
    InitByRoleId(t, e, r)
    {

        this.RoleIdInternal = t;
        this.RoleTypeInternal = e;
        this.InitByRoleType(t, r)
    }
    get RoleId()
    {

        return this.RoleIdInternal
    }
    get RoleType()
    {

        return this.RoleTypeInternal
    }
    get IsRoleOwned()
    {

        return this.GetIsRoleOwned()
    }
    get IsPerfectPlan()
    {

        return this.GetIsPerfectPlan()
    }
    get IsNormalPlanFinished()
    {

        return this.GetIsNormalPlanFinished()
    }
    get IsPerfectPlanFinished()
    {

        return this.GetIsPerfectPlanFinished()
    }
    get SkillSlots()
    {

        return this.GetSkillSlots()
    }
    get SkillGoalUpgradeLevel()
    {

        return this.GetSkillGoalUpgradeLevel()
    }
    get NormalDetailItems()
    {

        return this.GetNormalDetailItems()
    }
    get IsNormalAllMaterialEnough()
    {

        return this.GetIsNormalAllMaterialEnough()
    }
    get IsCurrentPlanAllMaterialEnough()
    {

        return this.GetIsCurrentPlanAllMaterialEnough()
    }
    get IsUnlockedPerfect()
    {

        return this.GetIsUnlockedPerfect()
    }
    get PerfectGoalUpgradeLevel()
    {

        return this.GetPerfectGoalUpgradeLevel()
    }
    get PerfectDetailItems()
    {

        return this.GetPerfectDetailItems()
    }
    get IsPerfectMaterialEnough()
    {

        return this.GetIsPerfectMaterialEnough()
    }
    get IsBreakthroughLevelLow()
    {

        return this.GetIsBreakthroughLevelLow()
    }
    get IsHideMaterialList()
    {

        return this.GetIsHideMaterialList()
    }
    get IsForecast()
    {

        return this.GetIsForecast()
    }
    get ShouldForcePerfectPlan()
    {

        return this.GetShouldForcePerfectPlan()
    }
    get CurrentPlanMaterialEnough()
    {

        return this.IsPerfectPlan ? this.IsPerfectMaterialEnough : this.IsNormalAllMaterialEnough
    }
    get CurrentPlanFinished()
    {

        return this.IsPerfectPlan ? this.IsPerfectPlanFinished : this.IsNormalPlanFinished
    }
    get IsRoleObtained()
    {

        return 0 === this.RoleType
    }
    GetJumpTarget()
    {

        return this.IsRoleOwned ? 1 : 2
    }
    GetButtonState()
    {

        return {

            Text: this.IsRoleOwned ? "RoleProject_Button01" : "RoleProject_Button02",
            IsHighlight: this.IsRoleOwned && (this.IsPerfectPlan ? this.IsPerfectMaterialEnough : this.IsNormalAllMaterialEnough)
        }
    }
    GetPlanSwitchButtonState()
    {

        return {

            IsShow: 0 < this.PerfectGoalUpgradeLevel.length,
            Text: this.IsPerfectPlan ? "RoleProject_Button_SkillUpgradeBasic" : "RoleProject_Button_SkillUpgradePrefect",
            IsHighlight: !this.IsPerfectPlan && this.IsNormalPlanFinished && !this.IsPerfectPlanFinished
        }
    }
    SwitchPlan()
    {

        throw new Error("SwitchPlan must be implemented by subclass")
    }
    GetIsCurrentPlanAllMaterialEnough()
    {

        return this.IsPerfectPlan ? this.IsPerfectMaterialEnough : this.IsNormalAllMaterialEnough
    }
}
exports.RoleDevSkillViewItemDataBase = RoleDevSkillViewItemDataBase;
//# sourceMappingURL=RoleDevSkillViewItemDataBase.js.map
