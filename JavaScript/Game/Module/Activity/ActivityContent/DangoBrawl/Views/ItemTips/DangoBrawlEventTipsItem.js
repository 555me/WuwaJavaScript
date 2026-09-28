"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlEventTipsItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
class DangoBrawlEventTipsItem extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UIText]]
    }
    Refresh(e)
    {
        e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetShopEvtConfigById(e);
        this.SetTextureByPath(e.Icon; this.GetTexture(0)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.Desc)
    }
}
exports.DangoBrawlEventTipsItem = DangoBrawlEventTipsItem;
//# sourceMappingURL=DangoBrawlEventTipsItem.js.map
