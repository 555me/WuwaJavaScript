"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TotalTopUpPreviewPersonalized37SubView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ItemController_1 = require("../../../../../Item/ItemController");
TotalTopUpDefine_1 = require("../../TotalTopUpDefine");
TotalTopUpPreviewSubViewBase_1 = require("./TotalTopUpPreviewSubViewBase");
TotalTopUpRecharge37InfoItem_1 = require("./TotalTopUpRecharge37InfoItem");
MAGNIFIER_NODES = [1, 2, 3];
class TotalTopUpPreviewPersonalized37SubView extends TotalTopUpPreviewSubViewBase_1.TotalTopUpPreviewSubViewBase
{
    constructor()
    {
        super(...arguments);
        this.kTM = void 0;
        this.kqg = [];
        this.GTM = () =>
        {
            this.OTM(0)
        };
        this.qTM = () =>
        {
            this.OTM(1)
        };
        this.FTM = () =>
        {
            this.OTM(2)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent]];
        this.BtnBindInfo = [[1;
this.GTM], [2;
this.qTM], [3;
this.FTM]]
    }
    async NTM(e)
    {
        if (e?.RewardData)
        {
            this.kqg = [...e.RewardData.ItemIdList];
            for (let e = 0; e < MAGNIFIER_NODES.length; e++) this.SetButtonUiActive(MAGNIFIER_NODES[e], e < this.kqg.length);
            var i = this.GetItem(0)?.GetOwner();
            i && (this.kTM = new TotalTopUpRecharge37InfoItem_1.TotalTopUpRecharge37InfoItem, await this.kTM.CreateThenShowByActorAsync(i); this.kTM.SetScore(e.RewardData.Score); this.kTM.SetHelpVisible(!1))
        }
    }
    ShowPreview(e)
    {
        this.NTM(e)
    }
    OTM(e)
    {
        if (!(e >= this.kqg.length))
        {
            var i = this.kqg[e];
            if (0 !== i)
            {
                var t = ConfigManager_1.ConfigManager.InventoryConfig?.GetItemConfigData(i);
                if (t)
                {
                    for (var [o, r] of TotalTopUpDefine_1.itemTipsFunctionList)
                        if (o(i, t)) return void r(i, t);
                    ItemController_1.ItemController.OpenItemTipsByItemId(i, !1)
                }
                else TotalTopUpDefine_1.TotalTopUpUtil.Error("未找到个性化饰品道具配置", ["ItemId", i])
            }
        }
    }
}
exports.TotalTopUpPreviewPersonalized37SubView = TotalTopUpPreviewPersonalized37SubView;
//# sourceMappingURL=TotalTopUpPreviewPersonalized37SubView.js.map
