"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifyBreakSequenceCamera extends TsAnimNotifyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.打断所有 = !1;
        this.生效客户端 = 0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_Notify(e, s)
    {
        return !0
    }
    GetNotifyName()
    {
        return "打断特写镜头"
    }
}
exports.default = TsAnimNotifyBreakSequenceCamera;
//# sourceMappingURL=TsAnimNotifyBreakSequenceCamera.js.map
