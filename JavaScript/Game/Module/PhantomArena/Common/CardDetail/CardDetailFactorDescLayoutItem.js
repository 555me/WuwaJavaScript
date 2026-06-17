"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CardDetailFactorDescLayoutItem = void 0;
const UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
CardDetailFactorDescItem_1 = require("./CardDetailFactorDescItem");
class CardDetailFactorDescLayoutItem extends UiPanelBase_1.UiPanelBase
{

    constructor(e, t)
    {

        super();
        this.CA1 = void 0;
        this.pA1 = () => new CardDetailFactorDescItem_1.CardDetailFactorDescItem;
        this.CA1 = new GenericLayout_1.GenericLayout(e; this.pA1, t?.GetOwner())
    }
    Refresh(e)
    {

        this.CA1.RefreshByData(e)
    }
    SetLayoutActive(e)
    {

        this.CA1.GetRootUiItem()?.SetUIActive(e)
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {

        if (e && !(e.length <= 1)) return e = Number(e[1]), (e = this.CA1?.GetGridByDisplayIndex(e)) ? [e, e] : void 0
    }
}
exports.CardDetailFactorDescLayoutItem = CardDetailFactorDescLayoutItem;
//# sourceMappingURL=CardDetailFactorDescLayoutItem.js.map
