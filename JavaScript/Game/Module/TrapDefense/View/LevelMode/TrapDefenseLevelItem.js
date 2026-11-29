"use strict";
var __decorate = this && this.__decorate || function (e, t, r, s)
{
    var i;
    a = arguments.length;
    o = a < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, r) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, r, s);
    else
        for (var h = e.length - 1; 0 <= h; h--)(i = e[h]) && (o = (a < 3 ? i(o) : 3 < a ? i(t, r, o) : i(t, r)) || o);
    return 3 < a && o && Object.defineProperty(t, r, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TrapDefenseLevelItem = void 0;
const UE = require("ue");
Macro_1 = require("../../../../../Core/Preprocessor/Macro");
GlobalData_1 = require("../../../../GlobalData");
ModelManager_1 = require("../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
TrapDefenseLevelStarItem_1 = require("./TrapDefenseLevelStarItem");
class TrapDefenseLevelItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.ItemData = void 0;
        this.OnSelectLevelCallBack = void 0;
        this.LayoutStar = void 0;
        this.CreateItemStar = () => new TrapDefenseLevelStarItem_1.TrapDefenseLevelStarItem;
        this.OnClickToggleSelf = () =>
        {
            this.ScrollViewDelegate?.GetSelectedGridIndex() === this.GridIndex ? this.GetExtendToggle(0)?.SetToggleStateForce(1) : (ModelManager_1.ModelManager.GuideModel.FinishFocusGuideGroupOnView("TrapDefenseMainLevelView"); this.ScrollViewDelegate?.SelectGridProxy(this.GridIndex; this.DisplayIndex, !1))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIExtendToggleTextureTransition], [2, UE.UIArtText], [3, UE.UIText], [4, UE.UILayoutBase], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.OnClickToggleSelf]]
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        var e = this.GetLayoutBase(4);
        t = this.GetItem(5)?.GetOwner();
        this.LayoutStar = new GenericLayout_1.GenericLayout(e; this.CreateItemStar, t)
    }
    EditorShowActorLabel()
    {
        GlobalData_1.GlobalData.IsPlayInEditor && this.ItemData && this.RootItem?.GetOwner()?.SetActorLabel(this.ItemData.GetShowActorLabelStr())
    }
    async RefreshAsync(e)
    {
        this.ItemData = e;
        this.EditorShowActorLabel();
        this.GetArtText(2)?.SetText(e.Position.toString());
        this.GetText(3)?.ShowTextNew(e.Config.Name);
        this.GetItem(8)?.SetUIActive(!e.IsUnlock);
        let t = !0;
        for (const r of e.GetStarStateList())
            if (!r)
            {
                t = !1;
                break
            } this.GetItem(7)?.SetUIActive(t);
        this.UpdateLevelBg(), await this.LayoutStar.RefreshByDataAsync(e.GetStarStateList())
    }
    UpdateLevelBg()
    {
        var e = this.ItemData.IsEndless;
        t = this.GetUiExtendToggleTextureTransition(1);
        t.RootUIComp.SetUIActive(!e), e || this.SetExtendToggleTextureTransitionByPath(this.ItemData.Config.LevelNameImage, t);
        this.GetItem(6)?.SetUIActive(e)
    }
    OnSelected(e)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(1);
        this.OnSelectLevelCallBack?.(this)
    }
    OnDeselected(e)
    {
        this.GetExtendToggle(0)?.SetToggleStateForce(0)
    }
}
__decorate([Macro_1.MethodPruner], TrapDefenseLevelItem.prototype, "EditorShowActorLabel", null);
exports.TrapDefenseLevelItem = TrapDefenseLevelItem;
//# sourceMappingURL=TrapDefenseLevelItem.js.map
