"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TotalTopUpPreviewPersonalizedSubView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ItemController_1 = require("../../../../../Item/ItemController");
TotalTopUpDefine_1 = require("../../TotalTopUpDefine");
TotalTopUpPreviewSubViewBase_1 = require("./TotalTopUpPreviewSubViewBase");
buttonNodes = [0, 1, 2];
class TotalTopUpPreviewPersonalizedSubView extends TotalTopUpPreviewSubViewBase_1.TotalTopUpPreviewSubViewBase
{
    constructor()
    {
        super(...arguments);
        this.kqg = []
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIButtonComponent]]
    }
    ShowPreview(e)
    {
        this.kqg = [...e?.RewardData?.ItemIdList ?? []];
        for (let e = 0; e < buttonNodes.length; e++)
        {
            var o = buttonNodes[e];
            t = e < this.kqg.length;
            this.SetButtonUiActive(o, t), t && (t = this.GetButton(o)) && t.OnClickCallBack.Bind(() =>
            {
                this.eTt(e)
            })
        }
    }
    eTt(e)
    {
        var o = this.kqg[e];
        t = ConfigManager_1.ConfigManager.InventoryConfig?.GetItemConfigData(o);
        if (t)
        {
            for (var [r, i] of TotalTopUpDefine_1.itemTipsFunctionList)
                if (r(o, t)) return void i(o, t);
            ItemController_1.ItemController.OpenItemTipsByItemId(o, !1)
        }
        else TotalTopUpDefine_1.TotalTopUpUtil.Error("未找到个性化饰品道具配置", ["ItemId", o])
    }
}
exports.TotalTopUpPreviewPersonalizedSubView = TotalTopUpPreviewPersonalizedSubView;
//# sourceMappingURL=TotalTopUpPreviewPersonalizedSubView.js.map
