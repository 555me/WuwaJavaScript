"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomInteractDropDownItem = exports.phantomInteractDropDownItemOptionTextId = void 0;
const UE = require("ue"),
    DropDownItemBase_1 = require("../../../Common/DropDown/Item/DropDownItemBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
exports.phantomInteractDropDownItemOptionTextId = ["PhantomDisplay_SelectAll", "PhantomDisplay_SelectSpecial",
    "PhantomDisplay_SelectCommon"
];
class PhantomInteractDropDownItem extends DropDownItemBase_1.DropDownItemBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ]
    }
    GetDropDownToggle() {
        return this.GetExtendToggle(0)
    }
    OnShowDropDownItemBase(e) {
        var t = this.GetText(1),
            e = exports.phantomInteractDropDownItemOptionTextId[e];
        LguiUtil_1.LguiUtil.SetLocalTextNew(t, e)
    }
}
exports.PhantomInteractDropDownItem = PhantomInteractDropDownItem;
//# sourceMappingURL=PhantomInteractDropDownItem.js.map
