"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HudOnlyPopupQueue = void 0;
const Log_1 = require("../../../../Core/Common/Log");
class HudOnlyPopupQueue
{
    constructor()
    {
        this.AWi = []
    }
    get IsEmpty()
    {
        return 0 === this.AWi.length
    }
    get Length()
    {
        return this.AWi.length
    }
    Push(e)
    {
        void 0 !== e.DedupKey && this.WB0(e.DedupKey) ? Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCommon", 110, "[HudOnlyPopup] 重复任务跳过", ["ViewName", e.ViewName], ["DedupKey", e.DedupKey]) : this.AWi.push(e)
    }
    Shift()
    {
        return this.AWi.shift()
    }
    RemoveByKey(t)
    {
        for (let e = 0; e < this.AWi.length;
            ++e)
            if (this.AWi[e].DedupKey === t) return this.AWi.splice(e, 1), !0;
        return !1
    }
    Clear()
    {
        this.AWi.length = 0
    }
    WB0(e)
    {
        for (const t of this.AWi)
            if (t.DedupKey === e) return !0;
        return !1
    }
}
exports.HudOnlyPopupQueue = HudOnlyPopupQueue;
//# sourceMappingURL=HudOnlyPopupQueue.js.map
