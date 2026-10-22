"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PetalMechanicSkillItem = void 0;
const Info_1 = require("../../../../../Core/Common/Info");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
InputController_1 = require("../../../../Input/InputController");
InputEnums_1 = require("../../../../Input/InputEnums");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
BattleSkillItem_1 = require("../BattleSkillItem");
class PetalMechanicSkillItem extends BattleSkillItem_1.BattleSkillItem
{
    constructor()
    {
        super(...arguments);
        this.Srt = InputEnums_1.EInputAction.None
    }
    SetActionType(e)
    {
        this.Srt = e;
        this.IsShowOrShowing || this.Show()
    }
    RefreshKeyByActionName(e)
    {
        var t = Info_1.Info.OperationType;
        2 !== t || this.KeyActionName === e && this.KeyOperationType === t || (this.KeyItem && (this.KeyItem.RefreshByActionOrAxis(
        {
            ActionOrAxisName: e
        }); this.KeyItem.SetActive(!0)); this.KeyOperationType = t; this.KeyActionName = e)
    }
    RefreshSkillIconByResId(e)
    {
        e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        this.SetSkillIcon(e)
    }
    OnSkillButtonPressed()
    {
        this.ClickEffect?.Play(), InputController_1.InputController.InputAction(this.Srt, 1);
        this.LongPressTimerId = TimerSystem_1.TimerSystem.Delay(this.OnLongPress, 300)
    }
    OnSkillButtonReleased()
    {
        InputController_1.InputController.InputAction(this.Srt, 2)
    }
    OnInputAction(e = 0)
    {
        this.ClickEffect?.Play()
    }
}
exports.PetalMechanicSkillItem = PetalMechanicSkillItem;
//# sourceMappingURL=PetalMechanicSkillItem.js.map
