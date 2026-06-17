"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HoldingHandsInputLayer = void 0;
const EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
InputEnums_1 = require("../../../../../../Input/InputEnums");
InputLayer_1 = require("../../../../../../Input/InputLayer");
class HoldingHandsInputLayer extends InputLayer_1.InputLayer
{

    constructor()
    {

        super(...arguments);
        this.LongHoldLeaveTime = 1;
        this.SWu = void 0;
        this.MWu = new Map
    }
    Init(e)
    {

        this.SWu = e;
        this.LongHoldLeaveTime = e.Params.LongPressDuration
    }
    Clear()
    {

        this.SWu = void 0;
        this.MWu.clear()
    }
    GetLayerType()
    {

        return 9
    }
    GetIsHoldingHands()
    {

        return 0 !== this.SWu.GetRoleState()
    }
    HandlePress(e, n)
    {

        if (e === InputEnums_1.EInputAction.技能1) return HoldingHandsInputLayer.GetSwallowCommand()
    }
    HandleHold(e, n)
    {

        if (e === InputEnums_1.EInputAction.技能1) return this.GetIsHoldingHands() && (this.MWu.has(e) || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SkillLongPressStart, e), n > this.LongHoldLeaveTime && (this.SWu?.ReleaseAllHands("长按技能键", !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SkillLongPressEnd, e)); this.MWu.set(e, !0));
        HoldingHandsInputLayer.GetSwallowCommand()
    }
    HandleRelease(e, n)
    {

        if (this.MWu.delete(e); e === InputEnums_1.EInputAction.技能1) return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SkillLongPressEnd, e);
        HoldingHandsInputLayer.GetSwallowCommand()
    }
    IsHoldingAction(e)
    {

        return this.MWu.has(e)
    }
}
exports.HoldingHandsInputLayer = HoldingHandsInputLayer;
//# sourceMappingURL=HoldingHandsInputLayer.js.map
