"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiMarkSelectPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    HonamiMarkSelectItem_1 = require("./HonamiMarkSelectItem");
class HonamiMarkSelectPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ShowMode = 0, this.xqe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.xqe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), () => {
            return new HonamiMarkSelectItem_1.HonamiMarkSelectItem
        }), await this.xqe.RefreshByDataAsync(ConfigManager_1.ConfigManager.HonamiStoryConfig
            .GetHonamiMapMarkList()
            .map(e => e.Id)
            .sort((e, r) => e - r))
    }
    SetWorldMapSelfShow(e) {
        this.ShowMode = e
    }
    RefreshWorldMapSelfShow(e) {
        this.SetUiActive(2 === e)
    }
}
exports.HonamiMarkSelectPanel = HonamiMarkSelectPanel;
//# sourceMappingURL=HonamiMarkSelectPanel.js.map
