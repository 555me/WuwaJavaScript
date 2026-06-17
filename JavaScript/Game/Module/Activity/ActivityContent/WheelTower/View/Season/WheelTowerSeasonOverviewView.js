"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSeasonOverviewView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew"),
    WheelTowerSeasonOverviewItem_1 = require("./WheelTowerSeasonOverviewItem");
class WheelTowerSeasonOverviewView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.dsv = void 0, this.lqe = void 0, this.Bqe = () => {
            var e = new WheelTowerSeasonOverviewItem_1.WheelTowerSeasonOverviewItem;
            return e.SetClickCallback(this.usv), e
        }, this.usv = e => {
            e = {
                SeasonId: e
            };
            UiManager_1.UiManager.OpenView("WheelTowerSeasonMedalView", e)
        }, this.msv = () => {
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
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this
            .GetItem(0)
            .GetOwner()), this.lqe.SetCloseCallBack(this.msv), this.lqe.SetHelpBtnActive(!1)
    }
    OnStart() {
        this.dsv = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), this
            .Bqe), this.gsv()
    }
    gsv() {
        var e = (ConfigManager_1.ConfigManager.WheelTowerConfig.GetAllSeasonConfigs() ?? [])
            .map(e => e.Id);
        this.dsv?.RefreshByData(e)
    }
}
exports.WheelTowerSeasonOverviewView = WheelTowerSeasonOverviewView;
//# sourceMappingURL=WheelTowerSeasonOverviewView.js.map
