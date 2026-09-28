"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlPcAdapter = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
Global_1 = require("../../../../../../Global");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
class DangoBrawlPcAdapter
{
    constructor(e, t, r)
    {
        this.MbS = e;
        this.mhy = t;
        this.Iay = r;
        this.Platform = DangoBrawlDefine_1.EInputPlatform.Pc;
        this.RbS = !1;
        this.wbS = !1
    }
    Start()
    {}
    Stop()
    {}
    OnTick(e)
    {
        var t, r;
        i = Global_1.Global.CharacterController;
        i && (r = i.IsInputKeyDown(new UE.Key(new UE.FName("LeftMouseButton"))); t = this.RbS && !r; this.RbS = r; r = i.GetCursorPosition()) && (i = new UE.Vector(r.X, r.Y, 0); this.MbS.IsDragging ? (this.wbS = !1; this.MbS.UpdateDrag(i), t && this.MbS.EndDrag(i)) : ((r = this.Iay.IsSticky()) && (this.mhy.UpdateMove(i); this.wbS) && t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 109, "[Replace] TickSticky leftReleased=true → Place"); this.mhy.Place(i)); this.wbS = r))
    }
    async OnPointerClick(e, t, r)
    {
        return Promise.resolve()
    }
    async OnPointerBeginDrag(e, t, r)
    {
        return this.MbS.BeginDrag(e, t, r)
    }
    OnPointerDrag(e)
    {
        this.MbS.UpdateDrag(e)
    }
    async OnPointerEndDrag(e)
    {
        return this.MbS.EndDrag(e)
    }
}
exports.DangoBrawlPcAdapter = DangoBrawlPcAdapter;
//# sourceMappingURL=DangoBrawlPcAdapter.js.map
