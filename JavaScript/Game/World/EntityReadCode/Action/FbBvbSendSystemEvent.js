"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbBvbSendSystemEvent = void 0;
const UnionBvbEventDataHelper_1 = require("../Common/UnionBvbEventDataHelper");
class FbBvbSendSystemEvent
{

    constructor(t)
    {

        this.FbDataInternal = t;
        this.yM1 = !1;
        this.SM1 = void 0
    }
    static Create(t)
    {

        if (t) return new FbBvbSendSystemEvent(t)
    }
    get EventData()
    {

        var t, e;
        return !this.yM1 && (this.yM1 = !0; t = this.FbDataInternal.eventDataType(); e = UnionBvbEventDataHelper_1.UnionBvbEventDataHelper.GetUnionBvbEventDataObject(t)) && (this.SM1 = UnionBvbEventDataHelper_1.UnionBvbEventDataHelper.ReadUnionBvbEventData(t; this.FbDataInternal.eventData(e)));
        this.SM1
    }
}
exports.FbBvbSendSystemEvent = FbBvbSendSystemEvent;
//# sourceMappingURL=FbBvbSendSystemEvent.js.map
