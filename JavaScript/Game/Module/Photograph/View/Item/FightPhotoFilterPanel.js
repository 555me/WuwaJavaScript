"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoFilterPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    PhotographController_1 = require("../../PhotographController"),
    FightPhotoOptionItem_1 = require("./FightPhotoOptionItem");
class FightPhotoFilterPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.TV1 = void 0, this.RV1 = () => {
            var e = new FightPhotoOptionItem_1.FightPhotoOptionItem;
            return e.OnToggleClick = this.N8e, e
        }, this.N8e = e => {
            this.TV1.GetGenericLayout()
                .SelectGridProxyByKey(e.Id), PhotographController_1.PhotographController
                .SetFightPhotographExtraOption(0, e.Id)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UISprite]
        ]
    }
    async OnBeforeStartAsync() {
        this.TV1 = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), this
        .RV1);
        var e = ConfigManager_1.ConfigManager.PhotographConfig.GetAllFightPhotoOptionConfig() ?? [],
            t = (await this.TV1.RefreshByDataAsync(e), ModelManager_1.ModelManager.FightPhotoModel
                .GetFightPhotoExtraOption(0));
        void 0 !== t && 0 !== t ? (this.TV1.GetGenericLayout()
                .SelectGridProxyByKey(t), this.moc(t)) : 0 < e.length && this.TV1.SelectGridProxy(0), this
            .GetSprite(2)
            .SetUIActive(!1), this.GetSprite(3)
            .SetUIActive(!0), this.TV1.BindScrollValueChange(e => {
                e && (this.GetSprite(2)
                    .SetUIActive(0 < e.Y), this.GetSprite(3)
                    .SetUIActive(e.Y < 1))
            })
    }
    moc(e) {
        e = this.TV1?.GetItemByKey(e);
        e && 0 !== this.TV1.IsItemInViewport(e, 0) && this.TV1.ScrollTo(e)
    }
}
exports.FightPhotoFilterPanel = FightPhotoFilterPanel;
//# sourceMappingURL=FightPhotoFilterPanel.js.map
