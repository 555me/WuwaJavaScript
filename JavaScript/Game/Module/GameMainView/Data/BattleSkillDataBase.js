"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BattleSkillDataBase = void 0;
const InputEnums_1 = require("../../../Input/InputEnums");
class BattleSkillDataBase
{

    constructor()
    {

        this.ZMe = "";
        this.npo = !1;
        this.IsExploreAsFight = !1;
        this.AttributeUsageMode = 0;
        this.AttributeUsageParams = void 0;
        this.AttributeId = 0;
        this.MaxAttributeId = 0;
        this.IsShowLongPressInternal = !1;
        this.LongPressDuration = 0;
        this.IsConfigShowLongPress = !1;
        this.IsVisibleInternal = !0;
        this.IsEnableSlideControl = !1;
        this.IsLimitCountCustom = !1;
        this.RemainingCountCustom = 0;
        this.TotalCoolDownCustom = 0;
        this.HideCoolDownTextCustom = !1;
        this.IsLimitCountVehicleSkill = !1;
        this.RemainingCountVehicleSkill = 0;
        this.IsEnableDotIndicator = !1;
        this.DotIndicatorCount = 0;
        this.SharedHoldRingFxActions = void 0
    }
    InitData(t)
    {

        this.ZMe = t;
        this.OnInitData()
    }
    OnInitData()
    {}
    GetActionType()
    {

        return InputEnums_1.EInputAction.None
    }
    GetInputAction()
    {

        return this.GetActionName()
    }
    IsEnableInput()
    {

        return !0
    }
    GetLongPressTime()
    {

        return 0
    }
    RefreshLongPressTime()
    {}
    GetIsLongPressControlCamera()
    {

        return !1
    }
    GetActionName()
    {

        return this.ZMe
    }
    IsMultiStageSkill()
    {

        return !1
    }
    GetMultiSkillTexturePath()
    {

        return ""
    }
    GetSkillTexturePath()
    {

        return ""
    }
    GetSkillId()
    {

        return 0
    }
    GetSkillIconName()
    {

        return ""
    }
    GetMultiSkillInfo()
    {}
    GetGroupSkillCdInfo()
    {}
    HasCdComponent()
    {

        return !1
    }
    GetSkillRemainingCoolDown()
    {

        return 0
    }
    IsCdVisible()
    {

        return !1
    }
    RefreshIsEnable()
    {}
    IsVehicleSkillInCd()
    {

        return !1
    }
    GetRemainingCoolDownCustom()
    {

        return 0
    }
    GetAttribute()
    {

        return 0
    }
    GetMaxAttribute()
    {

        return 0
    }
    GetButtonType()
    {

        return 0
    }
    IsSkillInItemUseCd()
    {

        return !1
    }
    IsEquippedItemBanReqUse()
    {

        return !1
    }
    IsSkillInItemUseBuffCd()
    {

        return !1
    }
    GetEquippedItemUsingBuffCd()
    {

        return [0, 0]
    }
    IsSkillInItemUseSkillCd()
    {

        return !1
    }
    GetEquippedItemUsingSkillCd()
    {

        return [0, 0]
    }
    GetVehicleSkillCd()
    {

        return [0, 0]
    }
    GetExploreSkillChange()
    {

        return this.npo
    }
    SetExploreSkillChange(t)
    {

        this.npo = t
    }
    GetMaxAttributeEffectPath()
    {

        return ""
    }
    GetMaxAttributeColor()
    {}
    GetDynamicEffectConfig()
    {}
    GetCdCompletedEffectId()
    {

        return 0
    }
    GetCdCompletedEffectConfig()
    {}
    HasConfigFollower()
    {

        return !1
    }
    GetFrameSpriteColor()
    {}
    HasAttribute()
    {

        return 0 !== this.AttributeId && 0 !== this.MaxAttributeId
    }
    IsEnable()
    {

        return !0
    }
    InitVehicleHandle()
    {}
    IsShowLongPress()
    {

        return this.IsShowLongPressInternal
    }
    RefreshIsShowLongPress()
    {}
    RefreshLongPressDuration()
    {}
    GetLongPressDuration()
    {

        return this.LongPressDuration
    }
    GetIsLongPressing()
    {

        return !1
    }
    GetIsConfigShowLongPress()
    {

        return this.IsConfigShowLongPress
    }
    SetIsConfigShowLongPress(t)
    {

        this.IsConfigShowLongPress = t
    }
    IsVisible()
    {

        return this.IsVisibleInternal
    }
    GetMaxAttributeBurstEffectId()
    {

        return 0
    }
    GetMaxAttributeBurstEffectConfig()
    {}
    IsEnableLongPress()
    {

        return !1
    }
    GetFormationData()
    {}
    IsSkillIdChangeByTag()
    {

        return !1
    }
    GetValidSharedHoldRingFxActions()
    {}
}
exports.BattleSkillDataBase = BattleSkillDataBase;
//# sourceMappingURL=BattleSkillDataBase.js.map
