"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchTipData = void 0;
class FloroRanchTipData
{

    constructor()
    {

        this.TipType = 0;
        this.MainEntityData = void 0;
        this.SubEntityData = void 0;
        this.LastTipType = 0;
        this.LastMainEntityData = void 0;
        this.LastSubEntityData = void 0;
        this.TipType = 0;
        this.MainEntityData = void 0;
        this.SubEntityData = void 0;
        this.LastTipType = 0;
        this.LastMainEntityData = void 0;
        this.LastSubEntityData = void 0
    }
    ChangeTipInfo(i, t, s)
    {

        this.LastTipType = this.TipType;
        this.LastMainEntityData = this.MainEntityData;
        this.LastSubEntityData = this.SubEntityData;
        this.TipType = i;
        this.MainEntityData = t;
        this.SubEntityData = s
    }
    Clear()
    {

        this.ChangeTipInfo(0, void 0, void 0)
    }
}
exports.FloroRanchTipData = FloroRanchTipData;
//# sourceMappingURL=FloroRanchTipData.js.map
