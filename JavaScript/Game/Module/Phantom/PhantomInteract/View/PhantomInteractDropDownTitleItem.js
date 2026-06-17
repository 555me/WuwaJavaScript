"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomInteractDropDownTitleItem = void 0;
const UE = require("ue"),
    TitleItemBase_1 = require("../../../Common/DropDown/Item/TitleItemBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    PhantomInteractDropDownItem_1 = require("./PhantomInteractDropDownItem");
class PhantomInteractDropDownTitleItem extends TitleItemBase_1.TitleItemBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    ShowTemp(e, t) {
        var o = this.GetText(0),
            e = PhantomInteractDropDownItem_1.phantomInteractDropDownItemOptionTextId[e];
        LguiUtil_1.LguiUtil.SetLocalTextNew(o, e)
    }
}
exports.PhantomInteractDropDownTitleItem = PhantomInteractDropDownTitleItem;
//# sourceMappingURL=PhantomInteractDropDownTitleItem.js.map
