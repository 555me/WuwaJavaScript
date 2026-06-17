"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleArrowBlockHandler = exports.MotorcycleArrowInputHandler = void 0;
const InputEnums_1 = require("../../../Input/InputEnums");
InputFilter_1 = require("../../../Input/InputFilter");
InputFilterManager_1 = require("../../../Input/InputFilterManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
CharacterInputComponent_1 = require("../../../NewWorld/Character/Common/Component/CharacterInputComponent");
MOTORARROW_PRIORITY = 100;
MOTORARROW_BLOCK_PRIORITY = 99;
class MotorcycleArrowInputHandler
{

    constructor()
    {

        this.InputGroup = void 0;
        this.AxisValues = new Map;
        this.H6r = new Array;
        this.pyg = 0
    }
    Init()
    {

        this.InputGroup = new InputFilter_1.InputFilter(InputFilterManager_1.InputFilterManager.CharacterActions, void 0, InputFilterManager_1.InputFilterManager.CharacterAxes, void 0)
    }
    GetPriority()
    {

        return MOTORARROW_PRIORITY
    }
    GetInputFilter()
    {

        return this.InputGroup || this.Init();
        this.InputGroup
    }
    HandlePressEvent(e, t)
    {

        ModelManager_1.ModelManager.BattleInputModel?.GetInputEnable(e) && this.H6r.push(new CharacterInputComponent_1.InputEvent(e, 1, t; this.pyg++))
    }
    HandleReleaseEvent(e, t)
    {}
    HandleHoldEvent(e, t)
    {}
    HandleInputAxis(e, t)
    {

        e === InputEnums_1.EInputAxis.MoveRight && this.AxisValues.set(e, t)
    }
    ClearInputAxis(e)
    {

        this.AxisValues.clear()
    }
    ClearSingleAxisInput(e, t)
    {

        this.AxisValues.has(e) && this.AxisValues.delete(e)
    }
    PreProcessInput(e, t)
    {}
    PostProcessInput(e, t)
    {

        var r = this.GetController();
        if (r)
        {

            var n = this.AxisValues.get(InputEnums_1.EInputAxis.MoveRight) ?? 0;
            r.MoveRight(n, e);
            for (const o of this.H6r) o.Action === InputEnums_1.EInputAction.跳跃 && r.ExecSkillAction();
            this.H6r.length = 0
        }
    }
    GetController()
    {

        var e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController;
        if (e) return e
    }
}
exports.MotorcycleArrowInputHandler = MotorcycleArrowInputHandler;
class MotorcycleArrowBlockHandler
{

    Init()
    {}
    GetPriority()
    {

        return MOTORARROW_BLOCK_PRIORITY
    }
    GetInputFilter()
    {

        return new InputFilter_1.InputFilter(void 0, InputFilterManager_1.InputFilterManager.CharacterActions, void 0, InputFilterManager_1.InputFilterManager.CharacterAxes)
    }
    HandlePressEvent(e, t)
    {}
    HandleReleaseEvent(e, t)
    {}
    HandleHoldEvent(e, t)
    {}
    HandleInputAxis(e, t)
    {}
    ClearInputAxis(e)
    {}
    ClearSingleAxisInput(e, t)
    {}
    PreProcessInput(e, t)
    {}
    PostProcessInput(e, t)
    {}
}
exports.MotorcycleArrowBlockHandler = MotorcycleArrowBlockHandler;
//# sourceMappingURL=MAInputHandler.js.map
