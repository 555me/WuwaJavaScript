"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStorySettleSuccessView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    HonamiStoryController_1 = require("../../HonamiStoryController"),
    HonamiStorySettleItem_1 = require("./HonamiStorySettleItem");
class HonamiStorySettleSuccessView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.xqe = void 0, this.sGe = () => new HonamiStorySettleItem_1
            .HonamiStorySettleItem, this.Htu = () => {
                HonamiStoryController_1.HonamiStoryController.LeaveHonamiDungeon()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.Htu]
        ]
    }
    OnStart() {
        this.xqe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), this.sGe)
    }
    OnBeforeShow() {
        var e = this.OpenParam;
        e && (this.xqe?.RefreshByData(e.DisplayItems, void 0, !0), this.GetText(1)
            .SetText(e.TotalReward.toString()), this.GetItem(2)
            .SetUIActive(e.IsNewRecord), this.Qjm())
    }
    Qjm() {
        var e = ModelManager_1.ModelManager.HonamiStoryModel.GetRandomDialogData(2);
        AudioSystem_1.AudioSystem.PostEvent(e.AudioEvent)
    }
}
exports.HonamiStorySettleSuccessView = HonamiStorySettleSuccessView;
//# sourceMappingURL=HonamiStorySettleSuccessView.js.map
