"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpecialEnergyBarFeiXueSlot = void 0;
const SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
class SpecialEnergyBarFeiXueSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot
{

    constructor()
    {

        super(...arguments);
        this.DP_ = !1;
        this.FullStateChangedCallback = void 0
    }
    OnStart()
    {

        super.OnStart();
        this.imp(this.GetKeyEnable(), !0);
        for (const e of this.SlotItemList) e.SetFullEffectPercent(1)
    }
    RefreshBarPercent(e = !1)
    {

        super.RefreshBarPercent(e);
        this.imp(this.GetKeyEnable())
    }
    imp(e; t = !1)
    {

        this.DP_ === e && !t || (this.DP_ = e; this.FullStateChangedCallback?.(e))
    }
}
exports.SpecialEnergyBarFeiXueSlot = SpecialEnergyBarFeiXueSlot;
//# sourceMappingURL=SpecialEnergyBarFeiXueSlot.js.map
