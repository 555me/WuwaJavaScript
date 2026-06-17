"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballAttributeDetailView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem"),
    GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew"),
    PinballAttributeDetailItem_1 = require("./PinballAttributeDetailItem");
class PinballAttributeDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.AttributeDataList = void 0, this.CaptionItem = void 0, this.AttrScrollView =
            void 0, this.zLg = () => new PinballAttributeDetailItem_1.PinballAttributeDetailItem, this.dV1 =
        () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.AttributeDataList = this.OpenParam, this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem,
            this.AttrScrollView = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(1), this.zLg), await Promise.all([this.AttrScrollView
                .RefreshByDataAsync(this.AttributeDataList), this.CaptionItem.CreateThenShowByActorAsync(
                    this.GetItem(0)
                    .GetOwner())
            ]), this.CaptionItem.SetCloseCallBack(this.dV1)
    }
}
exports.PinballAttributeDetailView = PinballAttributeDetailView;
//# sourceMappingURL=PinballAttributeDetailView.js.map
