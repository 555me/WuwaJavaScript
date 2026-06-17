"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballItemGridLockComponent = void 0;
const PinballItemGridComponentBase_1 = require("./PinballItemGridComponentBase");
class PinballItemGridLockComponent extends PinballItemGridComponentBase_1.PinballItemGridComponentBase
{

    OnGetResourceId()
    {

        return "UiItem_ItemBaseLocked"
    }
    OnRefresh(e)
    {

        this.SetActive(e)
    }
}
exports.PinballItemGridLockComponent = PinballItemGridLockComponent;
//# sourceMappingURL=PinballItemGridLockComponent.js.map
