"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballItemGridWeaponReplaceComponent = void 0;
const PinballItemGridComponentBase_1 = require("./PinballItemGridComponentBase");
class PinballItemGridWeaponReplaceComponent extends PinballItemGridComponentBase_1.PinballItemGridComponentBase
{

    OnGetResourceId()
    {

        return "UiItem_ItemBaseWeaponLift"
    }
    OnRefresh(e)
    {

        this.SetActive(e)
    }
}
exports.PinballItemGridWeaponReplaceComponent = PinballItemGridWeaponReplaceComponent;
//# sourceMappingURL=PinballItemGridWeaponReplaceComponent.js.map
