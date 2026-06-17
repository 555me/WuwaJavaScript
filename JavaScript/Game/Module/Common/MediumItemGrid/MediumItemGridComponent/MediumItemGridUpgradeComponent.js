"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MediumItemGridUpgradeComponent = void 0;
const MediumItemGridComponent_1 = require("./MediumItemGridComponent");
class MediumItemGridUpgradeComponent extends MediumItemGridComponent_1.MediumItemGridComponent
{

    GetResourceId()
    {

        return "UiItem_Upgrade"
    }
    OnRefresh(e)
    {

        this.SetActive(e)
    }
}
exports.MediumItemGridUpgradeComponent = MediumItemGridUpgradeComponent;
//# sourceMappingURL=MediumItemGridUpgradeComponent.js.map
