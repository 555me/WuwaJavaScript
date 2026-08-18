"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifyFinishPokerPerformAction extends TsAnimNotifyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.PokerState = 0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_Notify(e, t)
    {
        return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GuessJokerFinishPokerPerformAction; this.PokerState), !0
    }
    GetNotifyName()
    {
        return "猜鬼牌完成动作动画通知"
    }
}
exports.default = TsAnimNotifyFinishPokerPerformAction;
//# sourceMappingURL=TsAnimNotifyFinishPokerPerformAction.js.map
