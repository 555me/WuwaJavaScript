"use strict";
var __decorate = this && this.__decorate || function (e, t, s, r)
{
    var i;
    a = arguments.length;
    o = a < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, s) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, s, r);
    else
        for (var h = e.length - 1; 0 <= h; h--)(i = e[h]) && (o = (a < 3 ? i(o) : 3 < a ? i(t, s, o) : i(t, s)) || o);
    return 3 < a && o && Object.defineProperty(t, s, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TrapDefenseBdSumBdItem = void 0;
const UE = require("ue");
Macro_1 = require("../../../../Core/Preprocessor/Macro");
GlobalData_1 = require("../../../GlobalData");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
TrapDefenseBdSumBdProgressItem_1 = require("./TrapDefenseBdSumBdProgressItem");
class TrapDefenseBdSumBdItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.ItemData = void 0;
        this.ClickCallBack = void 0;
        this.LayoutProgress = void 0;
        this.CreateItemLayoutProgress = () => new TrapDefenseBdSumBdProgressItem_1.TrapDefenseBdSumBdProgressItem;
        this.OnClickToggleRoot = e =>
        {
            1 === e && this.ScrollViewDelegate?.SelectGridProxy(this.GridIndex; this.DisplayIndex, !1)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UITexture], [2, UE.UITexture], [3, UE.UIText], [4, UE.UIText], [5, UE.UIText], [6, UE.UILayoutBase], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.OnClickToggleRoot]]
    }
    EditorShowActorLabel()
    {
        GlobalData_1.GlobalData.IsPlayInEditor && this.ItemData && this.RootItem?.GetOwner()?.SetActorLabel(this.ItemData.GetShowActorLabelStr())
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        var e = this.GetLayoutBase(6);
        t = this.GetItem(7)?.GetOwner();
        this.LayoutProgress = new GenericLayout_1.GenericLayout(e; this.CreateItemLayoutProgress, t)
    }
    async RefreshAsync(e)
    {
        var t = !(this.ItemData = e).IsUnlockInTheUi();
        this.GetItem(9)?.SetUIActive(t);
        this.GetItem(8)?.SetUIActive(!t);
        this.GetText(3)?.ShowTextNew(e.Config.Name);
        this.SetTextureByPath(e.Config.Icon; this.GetTexture(2)), await this.UpdateProgress();
        this.EditorShowActorLabel()
    }
    async UpdateProgress()
    {
        var e;
        t = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBdSum.IsInstance;
        s = this.GetText(5);
        r = this.GetText(4);
        this.LayoutProgress.SetActive(t);
        s.SetUIActive(t), t ? (t = this.ItemData.GetCurActiveQualityPool(), r?.ShowTextNew("TrapDefense_BdSumBdItemDescQuality" + t); e = this.ItemData.GetCurrentActiveProgressNum(), LguiUtil_1.LguiUtil.SetLocalTextNew(s, "TrapDefense_BdSumBdItem_ProgressRichText", e; this.ItemData.SumProgress); s = this.GetTexture(1); e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_GangsItemLight_" + t); this.SetTextureByPath(e, s), await this.LayoutProgress.RefreshByDataAsync(this.ItemData.GetBdProgressInfoList())) : r?.ShowTextNew(this.ItemData.Config.SimpleDesc)
    }
    OnSelected()
    {
        this.GetExtendToggle(0)?.SetToggleState(1);
        this.ClickCallBack?.(this.ItemData);
        this.LayoutProgress.GetLayoutItemList().forEach(e =>
        {
            e.SetQualityArrowShow(!0)
        })
    }
    OnDeselected()
    {
        this.GetExtendToggle(0)?.SetToggleState(0);
        this.LayoutProgress.GetLayoutItemList().forEach(e =>
        {
            e.SetQualityArrowShow(!1)
        })
    }
}
__decorate([Macro_1.MethodPruner], TrapDefenseBdSumBdItem.prototype, "EditorShowActorLabel", null);
exports.TrapDefenseBdSumBdItem = TrapDefenseBdSumBdItem;
//# sourceMappingURL=TrapDefenseBdSumBdItem.js.map
