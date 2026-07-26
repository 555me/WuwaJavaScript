"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleUiJoystickData = void 0;
const CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine");
GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager");
ModelManager_1 = require("../../Manager/ModelManager");
class BattleUiJoystickData
{
    constructor()
    {
        this.kzC = [];
        this.iX0 = new Set;
        this.qzC = (e, t) =>
        {
            t ? this.iX0.add(e) : this.iX0.delete(e);
            this.RefreshMotorcycleRoundJoystick()
        }
    }
    Init()
    {}
    Clear()
    {
        this.GzC()
    }
    OnLeaveLevel()
    {
        this.GzC()
    }
    EnterVehicle(e)
    {
        if (e.IsRolePassenger(!0))
        {
            e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e.VehicleEntity?.Id ?? 0);
            if (e?.Valid)
            {
                var t = e.Entity.GetComponent(222);
                for (const a of CommonParamById_1.configCommonParamById.GetStringArrayConfig("VehicleRoundJoystickTriggerTags"))
                {
                    var i = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(a);
                    i = (t.HasTag(i) && this.iX0.add(i), t.ListenForTagAddOrRemove(i; this.qzC));
                    this.kzC.push(i)
                }
            }
            this.RefreshMotorMobileButtonLayout()
        }
    }
    LeaveVehicle(e)
    {
        this.GzC()
    }
    RefreshMotorcycleRoundJoystick(e)
    {
        e = this.rX0(e);
        e = 0 < this.iX0.size || e;
        ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.SetIsRoundJoystick(e)
    }
    RefreshMotorMobileSkillButtonLayout(e)
    {
        e = this.rX0(e);
        ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.SetIsRoundJoystickButtonLayout(e)
    }
    RefreshMotorMobileButtonLayout(e)
    {
        this.RefreshMotorMobileSkillButtonLayout(e);
        this.RefreshMotorcycleRoundJoystick(e)
    }
    rX0(e)
    {
        return void 0 !== e ? e : 0 === GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.MotorMobileButtonLayout)
    }
    GzC()
    {
        for (const e of this.kzC) e.EndTask();
        this.kzC.length = 0;
        this.iX0.clear()
    }
}
exports.BattleUiJoystickData = BattleUiJoystickData;
//# sourceMappingURL=BattleUiJoystickData.js.map
