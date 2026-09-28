"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionRecoveryChoosePanel = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiViewSequence_1 = require("../../../../Ui/Base/UiViewSequence");
UiManager_1 = require("../../../../Ui/UiManager");
CommonItemSelectView_1 = require("../../../Common/CommonItemSelectView");
FilterEntrance_1 = require("../../../Common/FilterSort/Filter/View/FilterEntrance");
SortEntrance_1 = require("../../../Common/FilterSort/Sort/View/SortEntrance");
ItemTipsComponent_1 = require("../../../Common/ItemTips/ItemTipsComponent");
ItemTipsDefine_1 = require("../../../Common/ItemTips/ItemTipsDefine");
ItemTipsUtilTool_1 = require("../../../Common/ItemTips/ItemTipsUtilTool");
class VisionRecoveryChoosePanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.UiViewSequence = void 0;
        this.Fvt = void 0;
        this.Vvt = void 0;
        this.Mpt = void 0;
        this.vpt = void 0;
        this.Hvt = void 0;
        this.jvt = void 0;
        this.d3a = void 0;
        this.OnClickMask = () =>
        {
            this.GetItem(3).SetUIActive(!1);
            this.GetButton(2).RootUIComp.SetUIActive(!1)
        };
        this.OnClickCloseBtn = () =>
        {
            this.Hvt ? this.Hvt() : this.SetActive(!1)
        };
        this.OnClickSelectAllToggle = e =>
        {
            this.d3a && this.d3a(e)
        };
        this.Wvt = (t, i) =>
        {
            t = ItemTipsUtilTool_1.ItemTipsComponentUtilTool.GetTipsDataById(t, i);
            if (t instanceof ItemTipsDefine_1.TipsVisionData)
            {
                let e = 0;
                for (const s of this.Fvt.GetCurrentSelectedData())
                    if (s.IncId === i)
                    {
                        e = s.SelectedCount;
                        break
                    } t.SelectedCount = e
            }
            this.ShowTipsComponent(t)
        };
        this.Qvt = e =>
        {
            this.Fvt.UpdateByDataList(e);
            this.Vvt.SetActive(!1);
            this.jvt && this.jvt(e)
        };
        this.Aqu = () =>
        {
            UiManager_1.UiManager.OpenView("PhantomManageView")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIButtonComponent], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIButtonComponent], [7, UE.UIExtendToggle], [9, UE.UIButtonComponent]];
        this.BtnBindInfo = [[2;
this.OnClickMask], [6;
this.OnClickCloseBtn], [7;
this.OnClickSelectAllToggle], [9;
this.Aqu]]
    }
    OnBeforeCreateImplement()
    {
        this.UiViewSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this);
        this.AddUiBehavior(this.UiViewSequence)
    }
    async OnBeforeStartAsync()
    {
        this.Vvt = new ItemTipsComponent_1.ItemTipsComponentContentComponent, await this.Vvt.CreateByActorAsync(this.GetItem(3).GetOwner())
    }
    OnStart()
    {
        this.SetButtonUiActive(9, !0);
        this.Fvt = new CommonItemSelectView_1.CommonItemSelectView(this.GetItem(0));
        this.Mpt = new SortEntrance_1.SortEntrance(this.GetItem(5); this.Qvt);
        this.vpt = new FilterEntrance_1.FilterEntrance(this.GetItem(4); this.Qvt)
    }
    OnAfterShow()
    {
        this.OnAddEventListener()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSelectItemAdd; this.Wvt)
    }
    RefreshUi(e)
    {
        this.Fvt.UpdateSelectableComponent(e.SelectableComponentType, e.ItemDataBaseList, e.SelectedDataList, e.SelectableComponentData, e.ExpData);
        this.Mpt.SetSortToggleState(e.InitSortToggleState);
        this.UpdateFilterComponent(e.UseWayId, e.ItemDataBaseList), e.SelectedDataList.length <= 0 && this.GetExtendToggle(7).SetToggleStateForce(0)
    }
    UpdateFilterComponent(e, t)
    {
        let i = !1;
        s = !1;
        var n;
        e && ((n = ConfigManager_1.ConfigManager.SortConfig.GetSortId(e)) && 0 < n && (i = !0); n = ConfigManager_1.ConfigManager.FilterConfig.GetFilterId(e)) && 0 < n && (s = !0);
        this.Mpt.GetRootItem().SetUIActive(i);
        this.vpt.GetRootItem().SetUIActive(s), i || s ? (i && (n = this.vpt.GetUniqueIdByGroupId(e); this.Mpt.SetFilterUniqueId(n); this.Mpt.UpdateData(e, t); n = this.Mpt.GetUniqueIdByGroupId(e); this.vpt.SetSortUniqueId(n)), s && (n = this.Mpt.GetUniqueIdByGroupId(e); this.vpt.SetSortUniqueId(n); this.vpt.UpdateData(e, t); n = this.vpt.GetUniqueIdByGroupId(e); this.Mpt.SetFilterUniqueId(n))) : this.Fvt.UpdateByDataList(t)
    }
    SetAllSelectToggleVisible(e)
    {
        this.GetExtendToggle(7).RootUIComp.SetUIActive(e)
    }
    UpdatePartByIndex(e)
    {
        this.Fvt.RefreshPartByIndex(e)
    }
    BindClickCloseCallBack(e)
    {
        this.Hvt = e
    }
    BindClickSelectAllToggleCallback(e)
    {
        this.d3a = e
    }
    BindFilterSortRefresh(e)
    {
        this.jvt = e
    }
    ShowTipsComponent(e)
    {
        this.Vvt.Refresh(e);
        this.GetItem(3).SetUIActive(!0);
        this.GetButton(2).RootUIComp.SetUIActive(!0)
    }
    OnBeforeHide()
    {
        this.OnRemoveEventListener()
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSelectItemAdd; this.Wvt)
    }
    OnBeforeDestroy()
    {
        this.Fvt.Destroy();
        this.Vvt.Destroy()
    }
    GetFilterToggleItem()
    {
        return this.vpt?.GetFilterToggleItem()
    }
}
exports.VisionRecoveryChoosePanel = VisionRecoveryChoosePanel;
//# sourceMappingURL=VisionRecoveryChoosePanel.js.map
