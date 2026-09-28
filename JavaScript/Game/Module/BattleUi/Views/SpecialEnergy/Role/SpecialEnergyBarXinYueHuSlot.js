"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialEnergyBarXinYueHuSlot = void 0;
const UE = require("ue");
SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
class SpecialEnergyBarXinYueHuSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot
{
    constructor()
    {
        super(...arguments);
        this.PercentCallback = void 0;
        this.Index = 0
    }
    OnStart()
    {
        this.OverrideColor = !0, super.OnStart();
        var e = UE.Color.FromHex(this.Config.EffectColor);
        t = new UE.LinearColor(e);
        let r = e;
        this.Config.PointColor && (r = UE.Color.FromHex(this.Config.PointColor));
        for (const s of this.SlotItemList) s.SetFullEffectPercent(1);
        s.SetBarColor(e);
        s.SetPointColor(r);
        s.SetBgAndUseEffectColor(t)
    }
    RefreshBarPercent(e = !1)
    {
        super.RefreshBarPercent(e);
        e = this.PercentMachine.GetCurPercent();
        this.PercentCallback?.(this.Index, e)
    }
}
exports.SpecialEnergyBarXinYueHuSlot = SpecialEnergyBarXinYueHuSlot;
//# sourceMappingURL=SpecialEnergyBarXinYueHuSlot.js.map
