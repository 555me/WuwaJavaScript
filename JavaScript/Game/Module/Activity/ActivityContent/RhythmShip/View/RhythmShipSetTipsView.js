"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipSetTipsView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew");
class RhythmShipSetTipsView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.xqe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.GetItem(0);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe?.CreateThenShowByActorAsync(e
            .GetOwner()), this.lqe?.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.lqe.SetHelpBtnActive(!1), this.xqe = new GenericScrollViewNew_1.GenericScrollViewNew(this
            .GetScrollViewWithScrollbar(1), () => new KeyItem)
    }
    OnStart() {
        var e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipActionAll();
        this.xqe?.RefreshByData(e)
    }
}
exports.RhythmShipSetTipsView = RhythmShipSetTipsView;
class KeyItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    Refresh(e, i, t) {
        e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipActionById(e);
        e && (this.SetTextureByPath(e.Icon, this.GetTexture(0)), LguiUtil_1.LguiUtil.SetLocalTextNew(this
            .GetText(1), e.Name))
    }
}
//# sourceMappingURL=RhythmShipSetTipsView.js.map
