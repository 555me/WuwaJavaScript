"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowEnableHookMark = void 0;
const EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowEnableHookMark extends LevelFlowActionBase_1.LevelFlowActionBase
{

    constructor()
    {

        super(...arguments);
        this.vq = !1
    }
    Init(e)
    {

        return this.vq = e, this
    }
    OnExecute()
    {

        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.EnableGrapplingHookMark; this.vq);
        this.FinishExecute(!0)
    }
}
exports.LevelFlowEnableHookMark = LevelFlowEnableHookMark;
//# sourceMappingURL=LevelFlowEnableHookMark.js.map
