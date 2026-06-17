"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballItemGridRoleRecommendComponent = void 0;
const PinballItemGridComponentBase_1 = require("./PinballItemGridComponentBase");
class PinballItemGridRoleRecommendComponent extends PinballItemGridComponentBase_1.PinballItemGridComponentBase
{

    OnGetResourceId()
    {

        return "UiItem_ItemBaseRecommend"
    }
    OnRefresh(e)
    {

        this.SetActive(e)
    }
}
exports.PinballItemGridRoleRecommendComponent = PinballItemGridRoleRecommendComponent;
//# sourceMappingURL=PinballItemGridRoleRecommendComponent.js.map
