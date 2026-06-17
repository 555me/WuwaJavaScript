"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoFramePanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    PhotographController_1 = require("../../PhotographController"),
    FightPhotoFrameItem_1 = require("./FightPhotoFrameItem");
class FightPhotoFramePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.BD0 = void 0, this.qyf = () => {
            var e = new FightPhotoFrameItem_1.FightPhotoFrameItem;
            return e.OnToggleClick = this.N8e, e
        }, this.N8e = e => {
            this.BD0.GetGenericLayout()
                .SelectGridProxyByKey(e.Id), PhotographController_1.PhotographController
                .SetFightPhotographExtraOption(1, e.Id)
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
        this.BD0 = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), this
        .qyf);
        var e = ConfigManager_1.ConfigManager.PhotographConfig.GetAllFightPhotoFrameStyleConfig() ?? [],
            t = (await this.BD0.RefreshByDataAsync(e), ModelManager_1.ModelManager.FightPhotoModel
                .GetFightPhotoExtraOption(1));
        void 0 !== t && 0 !== t ? (this.BD0.GetGenericLayout()
            .SelectGridProxyByKey(t), this.moc(t)) : 0 < e.length && this.BD0.SelectGridProxy(0), this.NOp(
            void 0), this.BD0.BindScrollValueChange(e => {
            this.NOp(e)
        })
    }
    NOp(e) {
        this.BD0?.IsExpand ?? !1 ? (e = e?.Y ?? 0, this.GetSprite(2)
            .SetUIActive(0 < e), this.GetSprite(3)
            .SetUIActive(e < 1)) : (this.GetSprite(2)
            .SetUIActive(!1), this.GetSprite(3)
            .SetUIActive(!1))
    }
    moc(e) {
        e = this.BD0?.GetItemByKey(e);
        e && 0 !== this.BD0.IsItemInViewport(e, 0) && this.BD0.ScrollTo(e)
    }
}
exports.FightPhotoFramePanel = FightPhotoFramePanel;
//# sourceMappingURL=FightPhotoFramePanel.js.map
