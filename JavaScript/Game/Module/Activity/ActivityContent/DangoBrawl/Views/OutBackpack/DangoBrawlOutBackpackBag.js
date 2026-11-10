"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlOutBackpackBag = exports.EBagComponents = void 0;
const UE = require("ue");
DangoBrawlOutBackpackItemBase_1 = require("./DangoBrawlOutBackpackItemBase");
var EBagComponents;
! function (e)
{
    e[e.SprIconMask03 = 10] = "SprIconMask03";
    e[e.SprIconMask02 = 11] = "SprIconMask02"
}(EBagComponents = exports.EBagComponents || (exports.EBagComponents = {}));
class DangoBrawlOutBackpackBag extends DangoBrawlOutBackpackItemBase_1.DangoBrawlOutBackpackItemBase
{
    get PXS()
    {
        return this.GetTexture(EBagComponents.SprIconMask02)
    }
    get bXS()
    {
        return this.GetTexture(EBagComponents.SprIconMask03)
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([EBagComponents.SprIconMask03, UE.UITexture]);
        this.ComponentRegisterInfos.push([EBagComponents.SprIconMask02, UE.UITexture])
    }
    CollectIconTextures(e)
    {
        super.CollectIconTextures(e), void 0 !== this.PXS && e.push(this.PXS), void 0 !== this.bXS && e.push(this.bXS)
    }
}
exports.DangoBrawlOutBackpackBag = DangoBrawlOutBackpackBag;
//# sourceMappingURL=DangoBrawlOutBackpackBag.js.map
