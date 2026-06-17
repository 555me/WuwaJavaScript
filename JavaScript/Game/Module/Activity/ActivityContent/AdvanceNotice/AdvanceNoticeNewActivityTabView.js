"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AdvanceNoticeNewActivityTabView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    AdvanceNoticeTabViewBase_1 = require("./AdvanceNoticeTabViewBase");
class AdvanceNoticeNewActivityTabView extends AdvanceNoticeTabViewBase_1.AdvanceNoticeTabViewBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIScrollViewWithScrollbarComponent]
        ]
    }
    RefreshView() {
        var e = this.ViewModel.CurrentSubTabId,
            e = ConfigManager_1.ConfigManager.AdvanceNoticeConfig.GetAdvertisingTabActivityById(e);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.SubTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(2), e.Title), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e.Description),
            this.SetTextureWithPath(this.GetTexture(0), e.MainPic), this.GetScrollViewWithScrollbar(4)
            .SetScrollProgress(0)
    }
}
exports.AdvanceNoticeNewActivityTabView = AdvanceNoticeNewActivityTabView;
//# sourceMappingURL=AdvanceNoticeNewActivityTabView.js.map
