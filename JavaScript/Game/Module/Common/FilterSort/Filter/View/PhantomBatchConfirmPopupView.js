"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhantomBatchConfirmPopupView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
PhantomStackUtil_1 = require("../../../../Inventory/PhantomStackUtil");
LguiUtil_1 = require("../../../../Util/LguiUtil");
LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView");
ButtonItem_1 = require("../../../Button/ButtonItem");
LoopScrollMediumItemGrid_1 = require("../../../MediumItemGrid/LoopScrollMediumItemGrid");
class PhantomBatchConfirmPopupView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.vVt = void 0;
        this.q9a = void 0;
        this.FZC = void 0;
        this.s$a = void 0;
        this.C0t = void 0;
        this.I3a = e =>
        {
            for (let t = 0; t < this.C0t.PhantomUniqueIdList.length; t++)
                if (e === this.C0t.PhantomUniqueIdList[t]) return void this.vVt.RefreshGridProxy(t)
        };
        this.GGu = t =>
        {
            var e = new Set(t);
            for (let t = 0; t < this.C0t.PhantomUniqueIdList.length; t++)
            {
                var i = this.C0t.PhantomUniqueIdList[t];
                e.has(i) && this.vVt.RefreshGridProxy(t)
            }
        };
        this.K3e = () =>
        {
            var t = new PhantomConfirmMediumItemGrid;
            return t.SetUseFixedAsync(!0), t
        };
        this.qLn = () =>
        {
            this.C0t?.OnLeft?.();
            this.CloseMe()
        };
        this.NZC = () =>
        {
            this.C0t?.OnMiddle?.();
            this.CloseMe()
        };
        this.GLn = () =>
        {
            this.C0t?.OnRight?.();
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UILoopScrollViewComponent], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var t = [];
        this.q9a = new ButtonItem_1.ButtonItem, t.push(this.q9a.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()));
        this.FZC = new ButtonItem_1.ButtonItem, t.push(this.FZC.CreateThenShowByActorAsync(this.GetItem(5).GetOwner()));
        this.s$a = new ButtonItem_1.ButtonItem, t.push(this.s$a.CreateThenShowByActorAsync(this.GetItem(7).GetOwner())), await Promise.all(t)
    }
    OnStart()
    {
        this.C0t = this.OpenParam;
        this.vVt = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2); this.GetItem(3).GetOwner(); this.K3e);
        this.C0t.OnLeft ? (this.q9a?.SetUiActive(!0); this.q9a?.SetFunction(this.qLn); this.q9a?.SetShowText(this.C0t.LeftTxtKey)) : this.q9a?.SetUiActive(!1);
        this.C0t.OnMiddle ? (this.FZC?.SetUiActive(!0); this.FZC?.SetFunction(this.NZC); this.FZC?.SetShowText(this.C0t.MiddleTxtKey)) : this.FZC?.SetUiActive(!1);
        this.C0t.OnRight ? (this.s$a?.SetUiActive(!0); this.s$a?.SetFunction(this.GLn); this.s$a?.SetShowText(this.C0t.RightTxtKey)) : this.s$a?.SetUiActive(!1);
        this.Og()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemFuncValueChange; this.I3a), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemFuncValueBatchChange; this.GGu)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemFuncValueChange; this.I3a), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemFuncValueBatchChange; this.GGu)
    }
    Og()
    {
        var t;
        this.C0t && ((t = this.GetText(0)) && t.ShowTextNew(this.C0t.Title), (t = this.GetText(1)) && LguiUtil_1.LguiUtil.SetLocalTextNew(t, "PhantomBatchConfirmCount", PhantomStackUtil_1.PhantomStackUtil.GetStackUnitCountByIncIdList(this.C0t.PhantomUniqueIdList)), (t = this.GetText(6)) && t.ShowTextNew(this.C0t.SubTitle); this.vVt?.RefreshByData(this.C0t.PhantomUniqueIdList))
    }
}
exports.PhantomBatchConfirmPopupView = PhantomBatchConfirmPopupView;
class PhantomConfirmMediumItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{
    constructor()
    {
        super(...arguments);
        this.$8i = void 0
    }
    OnCanExecuteChange()
    {
        return !1
    }
    OnExtendToggleClicked()
    {
        ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemUid(this.$8i.GetUniqueId(); this.$8i.GetConfigId())
    }
    OnRefresh(t, e, i)
    {
        var s;
        o = ModelManager_1.ModelManager.InventoryModel;
        r = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(t);
        r && (this.$8i = r; o = o.GetPhantomItemData(t); s = r.GetQuality(); s = {
            Type: 3,
            Data: r,
            ItemConfigId: r.GetConfigId(!0),
            BottomText: "+" + r.GetPhantomLevel().toString(),
            StarLevel: s,
            QualityId: s,
            IsLockVisible: o.GetIsLock(),
            IsDeprecate: o.GetIsDeprecated(),
            IsRedDotVisible: !1,
            IsNewVisible: !1,
            Level: r.GetCost(),
            IsLevelTextUseChangeColor: !0,
            FetterGroupId: r.GetFetterGroupId(),
            StackDisplayInfo:
            {
                StackCount: o.GetStackCount(),
                SelectedCount: 0,
                AlwaysShowSelected: !1,
                CanStack: PhantomStackUtil_1.PhantomStackUtil.CanStackWithSameSpec(r)
            }
        }, ControllerHolder_1.ControllerHolder.PhantomBattleController.CheckIsEquip(t) && (o = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetEquipRole(t); r = ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsMain(t); s.VisionRoleHeadInfo = {
            RoleConfigId: o,
            VisionUniqueId: t
        }; s.IsMainVisionVisible = r); this.Apply(s))
    }
    GetCurrentData()
    {
        return this.$8i
    }
}
//# sourceMappingURL=PhantomBatchConfirmPopupView.js.map
