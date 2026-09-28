"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TotalTopUp37RewardListPanel = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
TotalTopUp37RewardItem_1 = require("./TotalTopUp37RewardItem");
ITEM_COUNT = 9;
class TotalTopUp37RewardListPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.vQa = []
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [];
        for (let e = 0; e < ITEM_COUNT; e++) this.ComponentRegisterInfos.push([e, UE.UIItem])
    }
    async OnBeforeStartAsync()
    {
        var t = [];
        for (let e = 0; e < ITEM_COUNT; e++)
        {
            var r;
            s = this.GetItem(e)?.GetOwner();
            s && (r = new TotalTopUp37RewardItem_1.TotalTopUp37RewardItem; this.vQa.push(r), t.push(r.CreateByActorAsync(s)))
        }
        await Promise.all(t)
    }
    Refresh(e)
    {
        var t = e.RewardViewModels;
        for (let e = 0; e < this.vQa.length; e++)
        {
            var r = this.vQa[e];
            s = e + 1 < t.length ? t[e + 1] : void 0;
            s ? (r.SetUiActive(!0), r.Refresh(s)) : r.SetUiActive(!1)
        }
    }
    MarkPreview(e)
    {
        for (const t of this.vQa) t.SetPreviewMark(t.RewardConfigId === e)
    }
}
exports.TotalTopUp37RewardListPanel = TotalTopUp37RewardListPanel;
//# sourceMappingURL=TotalTopUp37RewardListPanel.js.map
