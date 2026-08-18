"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeTabItem = void 0;
const CommonTabItem_1 = require("../../../../../../Common/TabComponent/TabItem/CommonTabItem");
UiTabSequence_1 = require("../../../../../../DynamicTab/UiTabViewBehavior/UiTabSequence");
class RoverlikeTabItem extends CommonTabItem_1.CommonTabItem
{
    RegisterViewModule(e)
    {
        e.AddUiTabViewBehavior(UiTabSequence_1.UiTabSequence).SetRootItem(e)
    }
}
exports.RoverlikeTabItem = RoverlikeTabItem;
//# sourceMappingURL=RoverlikeTabItem.js.map
