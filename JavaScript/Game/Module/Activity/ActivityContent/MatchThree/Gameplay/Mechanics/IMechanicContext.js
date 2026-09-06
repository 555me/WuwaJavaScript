"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CellZone = void 0;
class CellZone
{
    constructor(s, t, e, i)
    {
        this.RowStart = s;
        this.RowEnd = t;
        this.ColStart = e;
        this.ColEnd = i
    }
    Contains(s, t)
    {
        return s >= this.RowStart && s <= this.RowEnd && t >= this.ColStart && t <= this.ColEnd
    }
}
exports.CellZone = CellZone;
//# sourceMappingURL=IMechanicContext.js.map
