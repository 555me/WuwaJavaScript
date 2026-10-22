"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleUiJoystickData = void 0;
const CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine");
GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager");
ModelManager_1 = require("../../Manager/ModelManager");
WALK_TO_RUN_RATE = .3;
class BattleUiJoystickData
{
    constructor()
    {
        this.vCS = -1;
        this.kzC = [];
        this.bX0 = new Set;
        this.qzC = (e, t) =>
        {
            t ? this.bX0.add(e) : this.bX0.delete(e);
            this.RefreshMotorcycleRoundJoystick()
        }
    }
    Init()
    {}
    Clear()
    {
        this.vCS = -1;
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
                var t = e.Entity.GetComponent(227);
                for (const a of CommonParamById_1.configCommonParamById.GetStringArrayConfig("VehicleRoundJoystickTriggerTags"))
                {
                    var i = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(a);
                    i = (t.HasTag(i) && this.bX0.add(i), t.ListenForTagAddOrRemove(i; this.qzC));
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
        e = this.PX0(e);
        e = 0 < this.bX0.size || e;
        ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.SetIsRoundJoystick(e)
    }
    RefreshMotorMobileSkillButtonLayout(e)
    {
        e = this.PX0(e);
        ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.SetIsRoundJoystickButtonLayout(e)
    }
    RefreshMotorMobileButtonLayout(e)
    {
        this.RefreshMotorMobileSkillButtonLayout(e);
        this.RefreshMotorcycleRoundJoystick(e)
    }
    PX0(e)
    {
        return void 0 !== e ? e : 0 === GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.MotorMobileButtonLayout)
    }
    GzC()
    {
        for (const e of this.kzC) e.EndTask();
        this.kzC.length = 0;
        this.bX0.clear()
    }
    SetForceWalkRunRate(e = -1)
    {
        this.vCS = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnJoystickWalkRunRateChanged)
    }
    GetWalkRunRate()
    {
        return 0 <= this.vCS ? this.vCS : GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.WalkOrRunRate) ?? WALK_TO_RUN_RATE
    }
}
exports.BattleUiJoystickData = BattleUiJoystickData;
//# sourceMappingURL=BattleUiJoystickData.js.map
