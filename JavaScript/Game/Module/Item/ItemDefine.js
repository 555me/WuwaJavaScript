"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ItemConvertTipsParam = exports.ItemTipsParam = void 0;
const UiPopViewData_1 = require("../../Ui/Define/UiPopViewData");
class ItemTipsParam extends UiPopViewData_1.UiPopViewData
{

    constructor()
    {

        super(...arguments);
        this.ItemId = 0;
        this.ItemUid = 0;
        this.ExtraParam = void 0;
        this.CanSkip = !0
    }
}
exports.ItemTipsParam = ItemTipsParam;
class ItemConvertTipsParam
{

    constructor()
    {

        this.BeforeItemData = void 0;
        this.AfterItemData = void 0;
        this.ShowText = "";
        this.OnCancelCallBack = () =>
        {};
        this.OnConfirmCallBack = () =>
        {}
    }
}
exports.ItemConvertTipsParam = ItemConvertTipsParam;
//# sourceMappingURL=ItemDefine.js.map
