"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiPopFrameViewRegisterCenter = void 0;
const PopupTypeDangoBrawlItem_1 = require("../Module/Activity/ActivityContent/DangoBrawl/Views/Common/PopupTypeDangoBrawlItem");
FullScreenViewItem_1 = require("../Ui/Common/FullScreenViewItem");
InteractSystemViewItem_1 = require("../Ui/Common/InteractSystemViewItem");
NpcSystemViewItem_1 = require("../Ui/Common/NpcSystemViewItem");
PopupTypeBigItem_1 = require("../Ui/Common/PopupTypeBigItem");
PopupTypeLargeItem_1 = require("../Ui/Common/PopupTypeLargeItem");
PopupTypeMiddleItem_1 = require("../Ui/Common/PopupTypeMiddleItem");
PopupTypeRightItem_1 = require("../Ui/Common/PopupTypeRightItem");
PopupTypeSmallItem_1 = require("../Ui/Common/PopupTypeSmallItem");
UiPopFrameViewStorage_1 = require("../Ui/UiPopFrameViewStorage");
uiPopFrameViewCtorMap = {
    [1]: ["UiView_PopupB", PopupTypeBigItem_1.PopupTypeBigItem],
    4: ["UiView_PopupL", PopupTypeLargeItem_1.PopupTypeLargeItem],
    3: ["UiView_PopupM", PopupTypeMiddleItem_1.PopupTypeMiddleItem],
    2: ["UiView_PopupS", PopupTypeSmallItem_1.PopupTypeSmallItem],
    5: ["UiView_PopupL1", NpcSystemViewItem_1.NpcSystemViewItem],
    6: ["UiView_PopupL2", InteractSystemViewItem_1.InteractSystemViewItem],
    7: ["UiView_PopupFullScreen", FullScreenViewItem_1.FullScreenViewItem],
    8: ["UiView_SoundRemnantArenaPopupB", PopupTypeBigItem_1.PopupTypeBigItem],
    9: ["UiView_SoundRemnantArenaPopupM", PopupTypeMiddleItem_1.PopupTypeMiddleItem],
    10: ["UiView_SoundRemnantArenaPopupS", PopupTypeSmallItem_1.PopupTypeSmallItem],
    11: ["UiView_PasturePopupHelp", PopupTypeMiddleItem_1.PopupTypeMiddleItem],
    12: ["UiView_PopupR", PopupTypeRightItem_1.PopupTypeRightItem],
    13: ["UiView_CatapultStoryPopupB", PopupTypeBigItem_1.PopupTypeBigItem],
    14: ["UiView_CatapultStoryPopupM", PopupTypeMiddleItem_1.PopupTypeMiddleItem],
    15: ["UiView_CatapultStoryPopupS", PopupTypeSmallItem_1.PopupTypeSmallItem],
    16: ["UiView_PopupB", PopupTypeBigItem_1.PopupTypeBigItem],
    17: ["UiView_PopupS", PopupTypeSmallItem_1.PopupTypeSmallItem],
    18: ["UiView_DangoBrawlPopupB", PopupTypeDangoBrawlItem_1.PopupTypeDangoBrawlItem],
    19: ["UiView_DangoBrawlPopupM", PopupTypeDangoBrawlItem_1.PopupTypeDangoBrawlItem],
    20: ["UiView_DangoBrawlPopupS", PopupTypeDangoBrawlItem_1.PopupTypeDangoBrawlItem]
};
class UiPopFrameViewRegisterCenter
{
    static Init()
    {
        for (const p in uiPopFrameViewCtorMap)
        {
            var e = Number(p);
            UiPopFrameViewStorage_1.UiPopFrameViewStorage.RegisterUiBehaviourPop(e, uiPopFrameViewCtorMap[e])
        }
    }
}
exports.UiPopFrameViewRegisterCenter = UiPopFrameViewRegisterCenter;
//# sourceMappingURL=UiPopFrameViewRegisterCenter.js.map
