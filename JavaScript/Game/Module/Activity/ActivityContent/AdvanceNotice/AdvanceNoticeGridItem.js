"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AdvanceNoticeGridItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
class AdvanceNoticeGridItem extends UiPanelBase_1.UiPanelBase {
    constructor(i) {
        super(), this.AdvertisingPageInfoId = i, this.bD = 0, this.QOf = void 0, this.aFi = () => {
            ActivityControllerHolder_1.ActivityControllerHolder.AdvanceNoticeController
                ?.OpenAdvanceNoticeView(this.AdvertisingPageInfoId, this.bD)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UISprite],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.aFi]
        ]
    }
    OnStart() {
        this.QOf = this.GetTexture(1)
            .GetOwner()
            .GetComponentByClass(UE.UITextureTransitionComponent.StaticClass())
    }
    RefreshByTabId(i) {
        this.bD = i, this.Refresh()
    }
    Refresh() {
        var i = ConfigManager_1.ConfigManager.AdvanceNoticeConfig.GetAdvertisingTabInfoById(this.bD);
        this.SetTextureByPath(i.EntryButtonImage, this.GetTexture(1), void 0, () => {
            this.QOf.SetAllStateTexture(this.GetTexture(1)
                .GetTexture())
        }), this.SetSpriteByPath(i.TabIcon, this.GetSprite(2), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this
            .GetText(3), i.EntryButtonText)
    }
}
exports.AdvanceNoticeGridItem = AdvanceNoticeGridItem;
//# sourceMappingURL=AdvanceNoticeGridItem.js.map
