"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WeekCardView = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
PlatformSdkManagerNew_1 = require("../../../../Launcher/Platform/PlatformSdk/PlatformSdkManagerNew");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../Common/TimeUtil");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase");
UiManager_1 = require("../../../Ui/UiManager");
ButtonItem_1 = require("../../Common/Button/ButtonItem");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
UiTabSequence_1 = require("../../DynamicTab/UiTabViewBehavior/UiTabSequence");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
WeekCardCostGrid_1 = require("./WeekCardCostGrid");
WeekCardItem_1 = require("./WeekCardItem");
WeekCardScoreItem_1 = require("./WeekCardScoreItem");
class WeekCardView extends UiTabViewBase_1.UiTabViewBase
{
    constructor()
    {
        super(...arguments);
        this.ELg = new ButtonItem_1.ButtonItem;
        this.ILg = [new WeekCardItem_1.WeekCardItem, new WeekCardItem_1.WeekCardItem, new WeekCardItem_1.WeekCardItem];
        this.TLg = void 0;
        this.bLg = new WeekCardScoreItem_1.WeekCardScoreItem;
        this.C80 = 0;
        this.HLn = void 0;
        this.dWv = !1;
        this.RLg = () =>
        {
            this.LLg()
        };
        this.mji = () =>
        {
            var e = this.HLn?.GetHelpGroupId();
            void 0 !== e && ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
        };
        this.zSl = () =>
        {
            this.HLn?.IsBuy() || this.HLn?.OnBuy()
        };
        this.R3i = () =>
        {
            this.B2t() && this.TryEmitRefreshTips()
        };
        this.Wih = () =>
        {
            PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()?.ShowPlayStationStoreIcon(0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIHorizontalLayout], [6, UE.UIItem], [7, UE.UIButtonComponent], [8, UE.UIButtonComponent], [9, UE.UIText], [10, UE.UIText], [11, UE.UIText], [12, UE.UISprite]];
        this.BtnBindInfo = [[8;
this.mji]]
    }
    AddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ReceiveWeekCardDataEvent; this.RLg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DiscountShopTimerRefresh; this.R3i), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SdkPayEnd; this.Wih)
    }
    RemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ReceiveWeekCardDataEvent; this.RLg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DiscountShopTimerRefresh; this.R3i), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SdkPayEnd; this.Wih)
    }
    async OnBeforeStartAsync()
    {
        var e;
        this.C80 = "NewPlayerWeekCardView" === this.GetViewName() ? 1 : 0;
        this.HLn = ModelManager_1.ModelManager.WeekCardModel?.GetViewModel(this.C80), void 0 !== this.HLn && (this.wLg(), await this.HLn.RequestInfo(), PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk().GetIfNeedQueryProductInfoForce() && await ControllerHolder_1.ControllerHolder.PayGiftController.QueryPayGiftInfoAsync(), await Promise.all([this.PLg();
this.ALg();
this.DLg()]), void 0 !== (e = this.HLn.GetPayGiftId())) && this.G3a(e)
    }
    OnBeforeHide()
    {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()?.HidePlayStationStoreIcon()
    }
    OnAfterShow()
    {
        (this.GetTabBehavior(UiTabSequence_1.UiTabSequence)?.GetLevelSequencePlayer()).PlayLevelSequenceByName("Start");
        this.HLn?.OnAfterShow()
    }
    G3a(e)
    {
        return !PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()?.NeedConfirmSdkProductInfo() || (e = ModelManager_1.ModelManager.PayGiftModel.GetPayShopGoodsById(e).GetGetPayGiftData().ProductId, !!ModelManager_1.ModelManager.PayItemModel.GetProductInfoByGoodsId(e)) || ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(213)).FunctionMap.set(1, () =>
        {
            UiManager_1.UiManager.CloseView("PayShopRootView")
        }); e.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e); this.O3a(), !1)
    }
    async O3a()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Shop", 28, "OpenThirdPartyMessageBox"), await PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk().OpenMessageBox(ModelManager_1.ModelManager.PlayerInfoModel.GetThirdPartyUserId(), 3, 0)
    }
    async PLg()
    {
        const i = [this.GetItem(0).GetOwner();
this.GetItem(1).GetOwner();
this.GetItem(2).GetOwner()];
        await Promise.all(this.ILg.map(async (e, t) => e.CreateThenShowByActorAsync(i[t])))
    }
    async ALg()
    {
        await this.bLg.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())
    }
    wLg()
    {
        this.TLg = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(5), () => new WeekCardCostGrid_1.WeekCardCostGrid)
    }
    async DLg()
    {
        await this.ELg.CreateThenShowByActorAsync(this.GetButton(7).GetOwner());
        this.ELg.SetFunction(this.zSl)
    }
    OnStart()
    {
        this.LLg()
    }
    LLg()
    {
        this.B2t();
        this.ULg();
        this.xLg();
        this.BLg();
        this.kLg();
        this.iFi();
        this.mGe();
        this.E5v()
    }
    E5v()
    {
        this.TrySetSpriteByPath(this.HLn?.GetDiscountTexturePath(); this.GetSprite(12), !1)
    }
    mGe()
    {
        var e = this.HLn?.GetTitleTextKey();
        void 0 !== e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), e))
    }
    B2t()
    {
        var e = this.HLn?.GetCountDownLeftSec() ?? 0;
        t = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(0 < e ? e : 0);
        t = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4); this.HLn?.GetCountDownTextKey() ?? "", t.CountDownText ?? ""); this.ILg.forEach(e =>
        {
            e.RefreshTime()
        }), e <= 0);
        e = t && !this.dWv;
        return this.dWv = t, e
    }
    ULg()
    {
        this.ILg.forEach((e, t) =>
        {
            t = this.HLn?.GetWeekCardContentInfo(t);
            void 0 !== t && e.Refresh(this.HLn, t)
        })
    }
    xLg()
    {
        var e = this.HLn?.IsBuy() ?? !1;
        this.ELg.SetEnableClick(!e);
        this.ELg.SetLocalTextNew(this.HLn?.GetBuyButtonText() ?? "")
    }
    BLg()
    {
        this.TLg.RefreshByData(this.HLn?.GetTotalRewardData() ?? [])
    }
    kLg()
    {
        var e = this.HLn?.GetSendCostItemData();
        void 0 === e ? this.bLg.SetUiActive(!1) : (this.bLg.SetUiActive(!0); this.bLg.Refresh(e))
    }
    iFi()
    {
        this.GetText(9).SetText(this.HLn?.GetPrice() ?? "")
    }
    TryEmitRefreshTips()
    {
        ControllerHolder_1.ControllerHolder.PayShopController.ClosePayShopGoodDetailPopView(), ControllerHolder_1.ControllerHolder.ConfirmBoxController.CheckIsConfirmBoxOpen() || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshPayShop, 1, !0)
    }
}
exports.WeekCardView = WeekCardView;
//# sourceMappingURL=WeekCardView.js.map
