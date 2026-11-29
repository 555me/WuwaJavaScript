"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.Formation3DTabComponent = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
CommonTabTitle_1 = require("../../Common/TabComponent/CommonTabTitle");
CommonTabItemBase_1 = require("../../Common/TabComponent/TabItem/CommonTabItemBase");
EditFormationTabItem_1 = require("../../Common/TabComponent/TabItem/EditFormationTabItem");
LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView");
class Formation3DTabItem extends EditFormationTabItem_1.EditFormationTabItem
{
    constructor(t)
    {
        super(!1);
        this.oiE = t
    }
    OnRefresh(t, e, i)
    {
        super.OnRefresh(t, e, i);
        this.GetTabToggle().SetToggleStateForce(e ? 1 : 0, !1);
        this.ShowTeamBattleTips(this.oiE(i + 1))
    }
    OnSelected(t)
    {
        this.GetTabToggle().SetToggleStateForce(1, !1), t && this.SelectedCallBack(this.GridIndex)
    }
    OnDeselected(t)
    {
        this.GetTabToggle().SetToggleStateForce(0, !1)
    }
}
class Formation3DTabComponent extends UiPanelBase_1.UiPanelBase
{
    constructor(t, e, i)
    {
        super();
        this.niE = void 0;
        this.vVt = void 0;
        this.MUt = void 0;
        this.R6e = () =>
        {
            var t = new Formation3DTabItem(this.oiE);
            return t.InitTabItem();
            t.SetSelectedCallBack(this.pqe);
            t.SetCanExecuteChange(this.Lke), t
        };
        this.Lke = (t, e) => !(this.vVt.GetSelectedGridIndex() === t && !e) && (this.MUt?.(t) ?? !0);
        this.pqe = t =>
        {
            this.vVt.SelectGridProxy(t);
            var e = this.Nbt.GetCommonData(t);
            e && (this.niE.UpdateIcon(e.GetSmallIcon()); this.niE.UpdateTitle(e.GetTitleData()));
            this.Nbt.ToggleCallBack(t)
        };
        this.Nbt = e;
        this.oiE = i;
        this.CreateThenShowByActor(t.GetOwner())
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UILoopScrollViewComponent]]
    }
    OnStart()
    {
        var t = this.GetLoopScrollViewComponent(1);
        this.vVt = new LoopScrollView_1.LoopScrollView(t, t.TemplateGrid; this.R6e);
        this.niE = new CommonTabTitle_1.CommonTabTitle(this.GetItem(0))
    }
    OnBeforeDestroy()
    {
        this.niE?.Destroy();
        this.niE = void 0;
        this.vVt = void 0
    }
    async RefreshTabItemAsync(e)
    {
        var i = new Array;
        for (let t = 0; t < e; t++)
        {
            var o = new CommonTabItemBase_1.CommonTabItemData;
            o.Index = t;
            o.Data = this.Nbt.GetCommonData(t), i.push(o)
        }
        this.vVt.DeselectCurrentGridProxy(), await this.vVt.RefreshByDataAsync(i)
    }
    SelectToggleByIndex(t; e = !1)
    {
        e && this.vVt.DeselectCurrentGridProxy();
        this.vVt.GetSelectedGridIndex() !== t && this.Lke(t, !0) && (this.vVt.SelectGridProxy(t); this.pqe(t))
    }
    GetSelectedIndex()
    {
        return this.vVt.GetSelectedGridIndex()
    }
    ScrollToToggleByIndex(t)
    {
        this.vVt.ScrollToGridIndexLater(t, !1)
    }
    SetInitialNavigationFocus()
    {
        var t, e;
        !Info_1.Info.IsInGamepad() || (t = this.GetSelectedIndex()) < 0 || (this.vVt.ScrollToGridIndex(t, !1), (e = this.GetTabItemByIndex(t)) && e.GridIndex === t && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(e.GetRootItem(), !0, !0, !0))
    }
    GetTabItemByIndex(t)
    {
        if (this.vVt.IsGridDisplaying(t)) return this.vVt.UnsafeGetGridProxy(t)
    }
    RefreshTitleByIndex(t)
    {
        t = this.Nbt.GetCommonData(t);
        t && this.niE.UpdateTitle(t.GetTitleData())
    }
    SetCanChange(t)
    {
        this.MUt = t
    }
}
exports.Formation3DTabComponent = Formation3DTabComponent;
//# sourceMappingURL=Formation3DTabComponent.js.map
