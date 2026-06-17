"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    Log_1 = require("../../Core/Common/Log"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem");
class TsAnimNotifyFinishPokerPerformAction extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.PokerState = void 0
    }
    Constructor() {
        super.Constructor()
    }
    K2_Notify(e, t) {
        return this.PokerState ? (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .GuessJokerFinishPokerPerformAction, this.PokerState), !0) : (Log_1.Log.CheckWarn() && Log_1.Log
            .Warn("GuessJokerCard", 78, "PokerState is undefined"), !1)
    }
    GetNotifyName() {
        return "猜鬼牌完成动作动画通知"
    }
}
exports.default = TsAnimNotifyFinishPokerPerformAction;
//# sourceMappingURL=TsAnimNotifyFinishPokerPerformAction.js.map
