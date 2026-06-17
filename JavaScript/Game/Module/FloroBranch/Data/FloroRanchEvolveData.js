"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchEvolveData = void 0;
class FloroRanchEvolveData
{

    constructor(s)
    {

        this.CurExp = 0;
        this.CurLevel = 0;
        this.MaxLevel = 100;
        this.ExpPerLevel = 0;
        this.IsValid = !1;
        this.CurExp = s.ILs;
        this.CurLevel = s.TLs;
        this.ExpPerLevel = s.tRu;
        this.IsValid = !0
    }
    Refresh(s)
    {

        s ? (this.CurExp = s.ILs; this.CurLevel = s.TLs; this.ExpPerLevel = s.tRu; this.IsValid = !0) : this.IsValid = !1
    }
}
exports.FloroRanchEvolveData = FloroRanchEvolveData;
//# sourceMappingURL=FloroRanchEvolveData.js.map
