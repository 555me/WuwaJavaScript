"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlOutBackpackCostItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class DangoBrawlOutBackpackCostItem extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText]]
    }
    SetCostIcon(e)
    {
        this.SetSpriteByPath(e; this.GetSprite(0), !1)
    }
    SetCostNum(e)
    {
        this.GetText(1)?.SetText(e.toString())
    }
}
exports.DangoBrawlOutBackpackCostItem = DangoBrawlOutBackpackCostItem;
//# sourceMappingURL=DangoBrawlOutBackpackCostItem.js.map
