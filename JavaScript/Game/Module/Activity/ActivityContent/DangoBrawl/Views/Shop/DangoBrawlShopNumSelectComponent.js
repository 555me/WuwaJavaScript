"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlShopNumSelectComponent = void 0;
const UE = require("ue");
NumberSelectComponent_1 = require("../../../../../Common/NumberSelect/NumberSelectComponent");
class DangoBrawlShopNumSelectComponent extends NumberSelectComponent_1.NumberSelectComponent
{
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([8, UE.UISprite]);
        this.ComponentRegisterInfos.push([9, UE.UISprite])
    }
    SetComponentLimitState(e)
    {
        super.SetComponentLimitState(e);
        this.iiM(e)
    }
    iiM(e)
    {
        this.GetSprite(8)?.SetUIActive(!e);
        this.GetSprite(9)?.SetUIActive(e)
    }
}
exports.DangoBrawlShopNumSelectComponent = DangoBrawlShopNumSelectComponent;
//# sourceMappingURL=DangoBrawlShopNumSelectComponent.js.map
