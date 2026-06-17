"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleSkillItem = void 0;
const InputController_1 = require("../../../../Input/InputController");
InputEnums_1 = require("../../../../Input/InputEnums");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
BattleSkillItem_1 = require("../BattleSkillItem");
class MotorcycleSkillItem extends BattleSkillItem_1.BattleSkillItem
{

    constructor()
    {

        super(...arguments);
        this.wut = !1;
        this.jce = 0
    }
    Refresh(t)
    {

        t ? 201 === t.GetButtonType() ? this.jce = 1 : 202 === t.GetButtonType() ? this.jce = -1 : this.jce = 0 : this.jce = 0, super.Refresh(t)
    }
    RefreshSkillIconByResId(t)
    {

        t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t);
        this.SetSkillIcon(t)
    }
    OnSkillButtonPressed()
    {

        0 === this.jce ? super.OnSkillButtonPressed() : (this.wut = !0; this.ClickEffect?.Play(), InputController_1.InputController.InputAxis(InputEnums_1.EInputAxis.MoveForward; this.jce))
    }
    OnSkillButtonReleased()
    {

        0 === this.jce ? super.OnSkillButtonReleased() : (this.wut = !1, InputController_1.InputController.InputAxis(InputEnums_1.EInputAxis.MoveForward, 0))
    }
    Tick(t)
    {

        super.Tick(t);
        this.wut && InputController_1.InputController.InputAxis(InputEnums_1.EInputAxis.MoveForward; this.jce)
    }
    OnBeforeHide()
    {

        super.OnBeforeHide();
        this.wut = !1
    }
    OnInputAction()
    {

        0 === this.jce ? super.OnInputAction() : this.ClickEffect?.Play()
    }
}
exports.MotorcycleSkillItem = MotorcycleSkillItem;
//# sourceMappingURL=MotorcycleSkillItem.js.map
