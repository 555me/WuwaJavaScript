"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhantomManagerConfigRemovePopItem = void 0;
const UE = require("ue");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
LoopScrollMediumItemGrid_1 = require("../../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
PhantomStackUtil_1 = require("../../../../Inventory/PhantomStackUtil");
LguiUtil_1 = require("../../../../Util/LguiUtil");
LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView");
class PhantomManagerConfigRemovePopItem extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.CurrentSelected = 0;
        this.LoopScrollView = void 0;
        this.CurData = void 0;
        this.FgC = () =>
        {
            -1 !== this.CurrentSelected && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "PhantomProject_Reorganize_Des_3", PhantomStackUtil_1.PhantomStackUtil.GetStackUnitCountByDataList(this.CurData.DiscardList)); this.CurrentSelected = -1; this.LoopScrollView.RefreshByData(this.CurData.DiscardList, !1, void 0, !0); this.GetExtendToggle(2)?.SetToggleState(0); this.GetItem(9)?.SetUIActive(0 === this.CurData.DiscardList.length))
        };
        this.NgC = () =>
        {
            1 !== this.CurrentSelected && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "PhantomProject_Reorganize_Des_4", PhantomStackUtil_1.PhantomStackUtil.GetStackUnitCountByDataList(this.CurData.LockList)); this.GetExtendToggle(0)?.SetToggleState(0); this.CurrentSelected = 1; this.LoopScrollView.RefreshByData(this.CurData.LockList, !1, void 0, !0); this.GetItem(9)?.SetUIActive(0 === this.CurData.LockList.length))
        };
        this.J2i = () =>
        {
            this.CloseMe()
        };
        this.iGu = () =>
        {
            ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData().DoApplyOpera(this.CurData).then(t =>
            {
                t && (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("PhantomProject_Reorganize_Des_6"); this.CloseMe())
            })
        };
        this.oWi = () =>
        {
            return new PhantomConfigRemoveItemGrid
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIExtendToggle], [3, UE.UIText], [4, UE.UIText], [5, UE.UILoopScrollViewComponent], [6, UE.UIItem], [7, UE.UIButtonComponent], [8, UE.UIButtonComponent], [9, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.FgC], [2;
this.NgC], [7;
this.J2i], [8;
this.iGu]]
    }
    OnStart()
    {
        this.CurData = this.OpenParam;
        this.LoopScrollView = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(5); this.GetItem(6).GetOwner(); this.oWi), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "PhantomProject_Reorganize_Des_1", PhantomStackUtil_1.PhantomStackUtil.GetStackUnitCountByDataList(this.CurData.DiscardList)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "PhantomProject_Reorganize_Des_2", PhantomStackUtil_1.PhantomStackUtil.GetStackUnitCountByDataList(this.CurData.LockList)), 0 !== this.CurData.DiscardList.length ? (this.GetExtendToggle(0)?.SetToggleState(1); this.FgC()) : (this.GetExtendToggle(2)?.SetToggleState(1); this.NgC())
    }
}
exports.PhantomManagerConfigRemovePopItem = PhantomManagerConfigRemovePopItem;
class PhantomConfigRemoveItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{
    constructor()
    {
        super(...arguments);
        this.CurData = void 0;
        this.OZt = () =>
        {
            this.SetSelected(!1), ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemUid(this.CurData.GetUniqueId(); this.CurData.GetConfigId())
        }
    }
    OnStart()
    {
        this.GetItemGridExtendToggle().OnStateChange.Add(this.OZt)
    }
    OnBeforeDestroy()
    {
        this.GetItemGridExtendToggle().OnStateChange.Remove(this.OZt)
    }
    OnRefresh(t, i, e)
    {
        this.CurData = t;
        this.MRu(t)
    }
    MRu(t)
    {
        var i, e;
        o = t.GetUniqueId();
        o = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(o);
        o && (e = t.GetItemDataType(); i = {
            Type: 4,
            Data: t,
            ItemConfigId: t.GetConfigId(),
            IsLockVisible: t.GetIsLock(),
            IsDeprecate: t.GetIsDeprecated(),
            StarLevel: t.GetQuality()
        }; 3 === e ? ((e = i).ItemConfigId = o.GetConfigId(!0); e.QualityId = o.GetQuality(); e.Level = o.GetCost(); e.IsLevelTextUseChangeColor = !0; e.BottomTextId = "VisionLevel"; e.BottomTextParameter = [o.GetPhantomLevel()]; e.VisionFetterGroupId = o.GetFetterGroupId(); e.IsOmitBottomText = !0; e.StackDisplayInfo = {
            StackCount: t.GetStackCount(),
            SelectedCount: 0,
            AlwaysShowSelected: !1,
            CanStack: PhantomStackUtil_1.PhantomStackUtil.CanStackWithSameSpec(o)
        }; this.SetSelected(!1, !1)) : i.BottomText = t.GetCount().toString(); this.Apply(i))
    }
}
//# sourceMappingURL=PhantomManagerConfigRemovePopItem.js.map
