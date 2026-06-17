"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HandBookEntranceView = void 0;
const UE = require("ue"),
    ConfigCommon_1 = require("../../../Core/Config/ConfigCommon"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../Ui/UiManager"),
    GenericScrollViewNew_1 = require("../Util/ScrollView/GenericScrollViewNew"),
    HandBookController_1 = require("./HandBookController"),
    HandBookEntranceItem_1 = require("./HandBookEntranceItem");
class HandBookEntranceView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.bei = [], this.xqe = void 0, this.qei = [], this.lqe = void 0, this
            .OnHandBookDataInit = () => {
                this.InitVerticalLayout(), this.GetText(1)
                    ?.SetUIActive(!1)
            }, this.OnHandBookRedDotUpdate = () => {
                var i = this.qei.length;
                for (let e = 0; e < i; e++) this.qei[e].RefreshRedDot()
            }, this.InitVerticalLayout = () => {
                var e = ConfigCommon_1.ConfigCommon.ToList(ConfigManager_1.ConfigManager.HandBookConfig
                    .GetHandBookEntranceConfigList());
                e.sort(this.aei), this.bei = e, this.xqe || (this.xqe = new GenericScrollViewNew_1
                        .GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), this.sGe)), this.xqe
                    .RefreshByData(this.bei);
                const i = this.OpenParam;
                i && void 0 !== i.SelectedTabType && (e = this.bei.findIndex(e => e.Id === i.SelectedTabType),
                    e = this.xqe.GetItemByIndex(e)) && this.xqe?.LateScrollTo(e)
            }, this.sGe = () => {
                var e = new HandBookEntranceItem_1.HandBookEntranceItem;
                return this.qei.push(e), e
            }, this.aei = (e, i) => e.SortId - i.SortId, this.lyt = () => {
                UiManager_1.UiManager.CloseView("HandBookEntranceView")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [],
            i = (e.push(0), e.push(1), e.push(2), e.push(3), e.push(4), e.push(5), e.push(6), e.push(7), e.push(
                11), []);
        i.push(HandBookController_1.HandBookController.SendIllustratedInfoRequest(e)), i.push(
            HandBookController_1.HandBookController.SendIllustratedRedDotRequest()), i.push(
            HandBookController_1.HandBookController.RoleIllustratedInfoRequest()), await Promise.all(i)
    }
    OnStart() {
        this.InitCommonTabTitle(), this.OnHandBookRedDotUpdate(), this.OnHandBookDataInit()
    }
    OnBeforeShow() {
        HandBookController_1.HandBookController.SendIllustratedRedDotRequest()
            .then(() => {
                this.OnHandBookRedDotUpdate()
            })
    }
    InitCommonTabTitle() {
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("HandBookEntrance"),
            i = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById("HandBookEntrance");
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this
            .lyt), this.lqe.SetTitleLocalText(i), this.lqe.SetTitleIcon(e)
    }
    OnBeforeDestroy() {
        this.bei = [], this.qei = []
    }
}
exports.HandBookEntranceView = HandBookEntranceView;
//# sourceMappingURL=HandBookEntranceView.js.map
