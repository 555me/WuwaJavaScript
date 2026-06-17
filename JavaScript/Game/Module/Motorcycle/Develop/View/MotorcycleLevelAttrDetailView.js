"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleLevelAttrDetailView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    MotorcycleLevelAttrListScrollItem_1 = require("../Item/MotorcycleLevelAttrListScrollItem"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
class MotorcycleLevelAttrDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.NWe = void 0, this.OWe = () =>
            new MotorcycleLevelAttrListScrollItem_1.MotorcycleLevelAttrListScrollItem, this.xpt = () => {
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
    OnStart() {
        var e = CommonParamById_1.configCommonParamById.GetStringConfig("MotorAttributeIcon"),
            e = (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(
                    this.xpt), this.lqe.SetTitleLocalText("PrefabTextItem_1302715335_Text"), e && this.lqe
                .SetTitleIcon(e), this.NWe = new GenericScrollViewNew_1.GenericScrollViewNew(this
                    .GetScrollViewWithScrollbar(1), this.OWe), this.OpenParam);
        this.NWe.RefreshByData(e)
    }
    OnBeforeDestroy() {
        this.lqe.Destroy()
    }
}
exports.MotorcycleLevelAttrDetailView = MotorcycleLevelAttrDetailView;
//# sourceMappingURL=MotorcycleLevelAttrDetailView.js.map
