"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballItemGridUnavailableWeaponComponent = void 0;
const PinballItemGridComponentBase_1 = require("./PinballItemGridComponentBase");
class PinballItemGridUnavailableWeaponComponent extends PinballItemGridComponentBase_1.PinballItemGridComponentBase
{

    OnGetResourceId()
    {

        return "UiItem_ItemBaseUnavailableWeapon"
    }
    OnRefresh(e)
    {

        this.SetActive(e)
    }
}
exports.PinballItemGridUnavailableWeaponComponent = PinballItemGridUnavailableWeaponComponent;
//# sourceMappingURL=PinballItemGridUnavailableWeaponComponent.js.map
