"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhantomStackCountPopupView = exports.PhantomStackCountPopupData = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
ButtonItem_1 = require("../../Common/Button/ButtonItem");
MediumItemGrid_1 = require("../../Common/MediumItemGrid/MediumItemGrid");
NumberSelectComponent_1 = require("../../Common/NumberSelect/NumberSelectComponent");
PhantomStackUtil_1 = require("../PhantomStackUtil");
LguiUtil_1 = require("../../Util/LguiUtil");
class PhantomStackCountPopupData
{
    constructor()
    {
        this.FrameTitleText = "";
        this.TitleText = "";
        this.IncId = 0;
        this.MaxCount = 1;
        this.MinCount = 1;
        this.InitCount = 1
    }
}
exports.PhantomStackCountPopupData = PhantomStackCountPopupData;
class PhantomStackCountPopupView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this._dM = 0;
        this.ebM = !1;
        this.CdM = () =>
        {
            var t;
            this.C0t && (t = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(this.C0t.IncId)) && ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemUid(this.C0t.IncId; t.GetConfigId())
        };
        this.pdM = t =>
        {
            this.vdM(t)
        };
        this.rki = t =>
        {
            this.C0t?.OnCancel?.();
            this.CloseMe()
        };
        this.p5t = t =>
        {
            var e = this.WGe.GetSelectNumber();
            this.C0t?.OnConfirm?.(e);
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIItem], [7, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.hRa = new ButtonItem_1.ButtonItem;
        this.ZAt = new ButtonItem_1.ButtonItem;
        this.sft = new MediumItemGrid_1.MediumItemGrid, await Promise.all([this.hRa.CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
this.ZAt.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.sft.CreateThenShowByActorAsync(this.GetItem(6).GetOwner())])
    }
    OnStart()
    {
        var t;
        this.C0t = this.OpenParam;
        this.C0t && (this.C0t.FrameTitleText && this.ChildPopView?.SetTitleByTextIdAndArg(this.C0t.FrameTitleText); this.C0t.TitleText && this.GetText(0)?.ShowTextNew(this.C0t.TitleText); this.hRa.SetFunction(this.rki); this.ZAt.SetFunction(this.p5t); this.sft.BindOnCanExecuteChange(() => !1); this.sft.BindOnExtendToggleClicked(this.CdM); this.C0t.CancelText && this.hRa.SetShowText(this.C0t.CancelText); this.C0t.ConfirmText && this.ZAt.SetShowText(this.C0t.ConfirmText); t = !!this.C0t.TipsText; this.GetItem(4)?.SetUIActive(t), t && this.GetText(5)?.ShowTextNew(this.C0t.TipsText); this.WGe = new NumberSelectComponent_1.NumberSelectComponent(this.GetItem(3)); this.WGe.SetMinValue(this.C0t.MinCount); this.WGe.EnableUseCustomMinValue(!0); t = {
            MaxNumber: this.C0t.MaxCount,
            GetExchangeTableText: this.C0t.GetCountText ?? (t => new LguiUtil_1.TableTextArgNew("PhantomStack_AmountPickedTips", t)),
            ValueChangeFunction: this.pdM
        }; this.WGe.Init(t); t = MathUtils_1.MathUtils.Clamp(this.C0t.InitCount; this.C0t.MinCount; this.C0t.MaxCount); this.GetItem(7)?.SetUIActive(!1); this.ssc(t); this.WGe.ChangeValue(t, !0))
    }
    OnBeforeDestroy()
    {
        this.WGe?.Destroy()
    }
    ssc(t)
    {
        var e;
        i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(this.C0t.IncId);
        s = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(this.C0t.IncId);
        i && s ? (e = i.GetQuality(); this._dM = s.GetStackCount(); this.ebM = PhantomStackUtil_1.PhantomStackUtil.CanStackWithSameSpec(i); this.sft.Apply(
        {
            Type: 3,
            Data: i,
            ItemConfigId: i.GetConfigId(!0),
            BottomText: "+" + i.GetPhantomLevel(),
            StarLevel: e,
            QualityId: e,
            Level: i.GetCost(),
            IsLevelTextUseChangeColor: !0,
            FetterGroupId: i.GetFetterGroupId(),
            IsLockVisible: s.GetIsLock(),
            IsDeprecate: s.GetIsDeprecated(),
            StackDisplayInfo:
            {
                StackCount: this._dM,
                SelectedCount: t,
                AlwaysShowSelected: !0,
                CanStack: this.ebM
            }
        })) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 96, "[声骸堆叠] 数量选择弹窗找不到声骸数据", ["incId";
this.C0t.IncId])
    }
    vdM(t)
    {
        t = {
            StackCount: this._dM,
            SelectedCount: t,
            AlwaysShowSelected: !0,
            CanStack: this.ebM
        };
        this.sft?.SetPhantomStackDisplay(t)
    }
}
exports.PhantomStackCountPopupView = PhantomStackCountPopupView;
//# sourceMappingURL=PhantomStackCountPopupView.js.map
