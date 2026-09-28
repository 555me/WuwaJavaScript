"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FarmGoldDropDownRoot = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
DynamicMaskButton_1 = require("../../../../DynamicMask/DynamicMaskButton");
GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
FarmGoldDropDownItem_1 = require("./FarmGoldDropDownItem");
class FarmGoldDropDownRoot extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.CNe = void 0;
        this.Pe = void 0;
        this.lLt = void 0;
        this.xqe = void 0;
        this.BVS = t =>
        {
            var i = this.GetScrollViewWithScrollbar(3);
            this.OUt(!i.RootUIComp.bIsUIActive)
        };
        this.xVS = () =>
        {
            var t = new FarmGoldDropDownItem_1.FarmGoldDropDownItem;
            return t.SetActivityData(this.CNe);
            t.SetClickCallback(this.kVS), t
        };
        this.kVS = (t, i) =>
        {
            this.xqe.GetSelectedIndex() !== i && (i = this.CNe.GetLevelDataByIndex(this.Pe.GetConfig().SortId - 1), ActivityControllerHolder_1.ActivityControllerHolder.FarmGoldController.RequestSetDifficulty(this.CNe.Id; i.GetInstId(), t); this.OUt(!1))
        };
        this.FUt = () =>
        {
            this.OUt(!1)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [3, UE.UIScrollViewWithScrollbarComponent], [4, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.BVS]]
    }
    OnStart()
    {
        this.xqe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3); this.xVS; this.GetItem(4).GetOwner());
        this.OUt(!1)
    }
    SetActivityData(t)
    {
        this.CNe = t
    }
    RefreshLevelData(t)
    {
        this.Pe = t;
        this.GVS();
        this.OVS()
    }
    OVS()
    {
        var t;
        this.Pe && (t = this.CNe ? ConfigManager_1.ConfigManager.FarmGoldConfig.GetFarmGoldDifficultList(this.CNe.Id; this.Pe.GetInstId()) : []; this.xqe.RefreshByData(t); this.xqe.SelectGridProxy(this.Pe.GetSelectDifficultIndex()))
    }
    GVS()
    {
        this.Pe && this.GetText(1).SetText(this.CNe.GetDifficultTogText(this.Pe.GetSelectDifficult()))
    }
    OUt(t)
    {
        this.xqe.SetActive(t);
        this.GetExtendToggle(0)?.SetToggleState(t ? 0 : 1), t ? this.MLt() : this.TLt()
    }
    async MLt()
    {
        this.lLt || (this.lLt = new DynamicMaskButton_1.DynamicMaskButton; this.lLt.SetButtonFunction(this.FUt), await this.lLt.Init());
        this.lLt.SetAttachChildItem(this.RootItem);
        this.lLt.SetActive(!0)
    }
    TLt()
    {
        this.lLt && (this.lLt.ResetItemParent(); this.lLt.SetActive(!1))
    }
}
exports.FarmGoldDropDownRoot = FarmGoldDropDownRoot;
//# sourceMappingURL=FarmGoldDropDownRoot.js.map
