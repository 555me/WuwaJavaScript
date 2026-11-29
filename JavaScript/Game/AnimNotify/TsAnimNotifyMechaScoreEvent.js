"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifyMechaScoreEvent extends TsAnimNotifyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.FrameEventId = 0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_Notify(e, t)
    {
        return !1
    }
    GetNotifyName()
    {
        return "机甲赛道计分帧事件"
    }
}
exports.default = TsAnimNotifyMechaScoreEvent;
//# sourceMappingURL=TsAnimNotifyMechaScoreEvent.js.map
