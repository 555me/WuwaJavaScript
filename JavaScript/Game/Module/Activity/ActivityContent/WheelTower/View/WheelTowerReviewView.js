"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerReviewView = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
LguiUtil_1 = require("../../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew");
WheelTowerModeResultItem_1 = require("../Component/PreviousResult/WheelTowerModeResultItem");
class WheelTowerReviewView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.$xi = void 0;
        this.Omi = void 0;
        this.tWt = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIButtonComponent]];
        this.BtnBindInfo = [[3;
this.tWt]]
    }
    async OnBeforeStartAsync()
    {
        this.Omi = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), () => new WheelTowerModeResultItem_1.WheelTowerModeResultItem, void 0, !0);
        var e = this.OpenParam;
        this.$xi = e.OnClose;
        this.mGe(e.RecordInfo.bN_), await this.Omi?.RefreshByDataAsync(e.RecordInfo.dmC)
    }
    mGe(e)
    {
        e = ConfigManager_1.ConfigManager.WheelTowerConfig?.GetTowerConfig(e)?.CycleName;
        e = e ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? "" : "";
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "PrefabTextItem_1919949392_Text", e)
    }
    OnBeforeDestroy()
    {
        this.$xi?.();
        this.$xi = void 0
    }
}
exports.WheelTowerReviewView = WheelTowerReviewView;
//# sourceMappingURL=WheelTowerReviewView.js.map
