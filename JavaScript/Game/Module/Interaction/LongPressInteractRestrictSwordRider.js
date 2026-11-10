"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SwordRiderLongPressRestriction = void 0;
const Log_1 = require("../../../Core/Common/Log");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
InputEnums_1 = require("../../Input/InputEnums");
OperationRestrictUtils_1 = require("../../LevelGamePlay/OperationRestrict/OperationRestrictUtils");
ModelManager_1 = require("../../Manager/ModelManager");
swordRiderHiddenSkillButtons = [9, 10, 39];
swordRiderDisabledInputActions = [InputEnums_1.EInputAction.跳跃, InputEnums_1.EInputAction.攀爬, InputEnums_1.EInputAction.攻击, InputEnums_1.EInputAction.闪避, InputEnums_1.EInputAction.技能1, InputEnums_1.EInputAction.幻象1, InputEnums_1.EInputAction.大招, InputEnums_1.EInputAction.幻象2, InputEnums_1.EInputAction.锁定目标, InputEnums_1.EInputAction.瞄准];
class SwordRiderLongPressRestriction
{
    constructor()
    {
        this.YWM = !1
    }
    Enter(t)
    {
        this.mkS(t, !0)
    }
    Press(t)
    {
        this.YWM || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Interaction", 102, "[LongPress] 御剑长按交互-锁定玩家操作", ["触发键", t]), OperationRestrictUtils_1.OperationRestrictUtils.SetOperationRestrictByOption(this.gkS(t)); this.YWM = !0)
    }
    Release(t)
    {
        this.YWM && (this.YWM = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Interaction", 102, "[LongPress] 御剑长按交互-解锁玩家操作", ["触发键", t]), OperationRestrictUtils_1.OperationRestrictUtils.SetOperationRestrictEnableAll())
    }
    Exit(t)
    {
        this.YWM && (this.YWM = !1, OperationRestrictUtils_1.OperationRestrictUtils.SetOperationRestrictEnableAll());
        this.mkS(t, !1)
    }
    mkS(t, e)
    {
        ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.SetChildrenVisible(20, swordRiderHiddenSkillButtons, !e);
        for (const i of swordRiderDisabledInputActions) e && i === t || ModelManager_1.ModelManager.BattleInputModel?.SetInputEnable(i, !e, 4)
    }
    gkS(t)
    {
        return {
            Type: IAction_1.EPlayerOperationType.DisableModule,
            MoveOption:
            {
                Type: IAction_1.EMoveOperationType.Disable,
                Forward: !1,
                Back: !1,
                Left: !1,
                Right: !1
            },
            SkillOption:
            {
                Type: IAction_1.ESkillOperationType.DisableSection,
                DisplayMode: IAction_1.EDisplayModeInSkillOp.Disable,
                DisableBattleSkill:
                {
                    IsDisablePhantomSkill: t !== InputEnums_1.EInputAction.幻象2,
                    IsDisableCharacterSectionalSkill:
                    {
                        DisableShowClimb: t !== InputEnums_1.EInputAction.攀爬,
                        DisableAttack: t !== InputEnums_1.EInputAction.攻击,
                        DisableDodge: t !== InputEnums_1.EInputAction.闪避,
                        DisableSkill1: t !== InputEnums_1.EInputAction.技能1,
                        DisableUltimateSkill: t !== InputEnums_1.EInputAction.大招,
                        DisableExploreInput: t !== InputEnums_1.EInputAction.幻象1,
                        DisableLock: t !== InputEnums_1.EInputAction.锁定目标,
                        DisableAim: t !== InputEnums_1.EInputAction.瞄准,
                        DisableJump: t !== InputEnums_1.EInputAction.跳跃,
                        DisableSwitchRole1: t !== InputEnums_1.EInputAction.切换角色1,
                        DisableSwitchRole2: t !== InputEnums_1.EInputAction.切换角色2,
                        DisableSwitchRole3: t !== InputEnums_1.EInputAction.切换角色3
                    }
                },
                DisableSwitchRole: !0
            },
            CameraOption:
            {
                Type: IAction_1.ECameraOperationType.Disable
            },
            UiOption:
            {
                Type: IAction_1.EUiOperationType.Disable
            },
            SceneInteractionOption:
            {
                Type: IAction_1.ESceneInteractionOperationType.Enable
            }
        }
    }
}
exports.SwordRiderLongPressRestriction = SwordRiderLongPressRestriction;
//# sourceMappingURL=LongPressInteractRestrictSwordRider.js.map
