"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeekCardView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    PlatformSdkManagerNew_1 = require("../../../../Launcher/Platform/PlatformSdk/PlatformSdkManagerNew"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    UiTabSequence_1 = require("../../DynamicTab/UiTabViewBehavior/UiTabSequence"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    WeekCardCostGrid_1 = require("./WeekCardCostGrid"),
    WeekCardItem_1 = require("./WeekCardItem"),
    WeekCardScoreItem_1 = require("./WeekCardScoreItem");
class WeekCardView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.pLg = new ButtonItem_1.ButtonItem, this.vLg = [new WeekCardItem_1.WeekCardItem, new WeekCardItem_1.WeekCardItem, new WeekCardItem_1.WeekCardItem], this.yLg = void 0, this.SLg = new WeekCardScoreItem_1.WeekCardScoreItem, this.MLg = () => {
            this.ELg()
        }, this.mji = () => {
            var e = ConfigManager_1.ConfigManager.WeekCardConfig.GetConfig(ModelManager_1.ModelManager.WeekCardModel.WeekCardId);
            void 0 !== e && ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e.HelpGroupId)
        }, this.zSl = () => {
            var e = ModelManager_1.ModelManager.WeekCardModel;
            e.GetHasBuyWeekCard() || void 0 !== (e = e.GetWeekCardGiftData()) && ControllerHolder_1.ControllerHolder.PayGiftController.SdkPay(e.Id)
        }, this.R3i = () => {
            this.B2t() && this.TryEmitRefreshTips()
        }, this.Wih = () => {
            PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()?.ShowPlayStationStoreIcon(0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIHorizontalLayout],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent],
            [8, UE.UIButtonComponent],
            [9, UE.UIText]
        ], this.BtnBindInfo = [
            [8, this.mji]
        ]
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ReceiveWeekCardDataEvent, this.MLg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DiscountShopTimerRefresh, this.R3i), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SdkPayEnd, this.Wih)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ReceiveWeekCardDataEvent, this.MLg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DiscountShopTimerRefresh, this.R3i), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SdkPayEnd, this.Wih)
    }
    async OnBeforeStartAsync() {
        this.ILg();
        var e = ModelManager_1.ModelManager.WeekCardModel.GetWeekCardGiftData(),
            t = ConfigManager_1.ConfigManager.WeekCardConfig.GetWeekConfigByPayGiftId(e.Id),
            t = (await ControllerHolder_1.ControllerHolder.WeekCardController.RequestWeekCardInfo(t.Id), PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk().GetIfNeedQueryProductInfoForce());
        t && await ControllerHolder_1.ControllerHolder.PayGiftController.QueryPayGiftInfoAsync(), await Promise.all([this.TLg(), this.bLg(), this.RLg()]), this.G3a(e.Id)
    }
    OnBeforeHide() {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()?.HidePlayStationStoreIcon()
    }
    OnAfterShow() {
        (this.GetTabBehavior(UiTabSequence_1.UiTabSequence)?.GetLevelSequencePlayer()).PlayLevelSequenceByName("Start"), ModelManager_1.ModelManager.WeekCardModel.GetWeekCardGiftData().GetPayShopGoods().SaveRemindState(TimeUtil_1.TimeUtil.GetServerTime())
    }
    G3a(e) {
        return !PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()?.NeedConfirmSdkProductInfo() || (e = ModelManager_1.ModelManager.PayGiftModel.GetPayShopGoodsById(e).GetGetPayGiftData().ProductId, !!ModelManager_1.ModelManager.PayItemModel.GetProductInfoByGoodsId(e)) || ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(213)).FunctionMap.set(1, () => {
            UiManager_1.UiManager.CloseView("PayShopRootView")
        }), e.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e), this.O3a(), !1)
    }
    async O3a() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Shop", 27, "OpenThirdPartyMessageBox"), await PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk().OpenMessageBox(ModelManager_1.ModelManager.PlayerInfoModel.GetThirdPartyUserId(), 3, 0)
    }
    async TLg() {
        const r = [this.GetItem(0).GetOwner(), this.GetItem(1).GetOwner(), this.GetItem(2).GetOwner()];
        await Promise.all(this.vLg.map(async (e, t) => e.CreateThenShowByActorAsync(r[t])))
    }
    async bLg() {
        await this.SLg.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())
    }
    ILg() {
        this.yLg = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(5), () => new WeekCardCostGrid_1.WeekCardCostGrid)
    }
    async RLg() {
        await this.pLg.CreateThenShowByActorAsync(this.GetButton(7).GetOwner()), this.pLg.SetFunction(this.zSl)
    }
    OnStart() {
        this.ELg()
    }
    ELg() {
        this.B2t(), this.LLg(), this.wLg(), this.PLg(), this.ALg(), this.iFi()
    }
    B2t() {
        var e, t;
        let r = !1;
        return ModelManager_1.ModelManager.WeekCardModel.GetHasBuyWeekCard() ? (t = TimeUtil_1.TimeUtil.SetTimeSecond(ModelManager_1.ModelManager.WeekCardModel.EndTimeStamp) - TimeUtil_1.TimeUtil.GetServerTime(), e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(0 < t ? t : 0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "WeekCard_1005", e.CountDownText ?? ""), t <= 0 && (r = !0)) : (e = ModelManager_1.ModelManager.WeekCardModel.GetActivityEndTime() - TimeUtil_1.TimeUtil.GetServerTime(), t = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(0 < e ? e : 0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "WeekCard_1004", t.CountDownText ?? ""), e <= 0 && (r = !0)), this.vLg.forEach((e, t) => {
            e.RefreshTime()
        }), r
    }
    LLg() {
        const r = ModelManager_1.ModelManager.WeekCardModel;
        this.vLg.forEach((e, t) => {
            e.Refresh(r.GetWeekCardContentInfo(t))
        })
    }
    wLg() {
        var e = ModelManager_1.ModelManager.WeekCardModel.GetHasBuyWeekCard();
        this.pLg.SetEnableClick(!e), this.pLg.SetLocalTextNew(e ? "WeekCard_1008" : "WeekCard_1007")
    }
    PLg() {
        var e = ModelManager_1.ModelManager.WeekCardModel.GetAllWeekCardContentInfos();
        const r = new Map;
        e.forEach(e => {
            Object.entries(e.fRf).forEach(([e, t]) => {
                e = Number(e);
                r.has(e) ? r.set(e, r.get(e) + t) : r.set(e, t)
            })
        });
        e = Array.from(r.entries()).map(([e, t]) => ({
            ItemId: e,
            Count: t,
            Tips: ""
        })).sort((e, t) => e.ItemId - t.ItemId);
        this.yLg.RefreshByData(e)
    }
    ALg() {
        this.SLg.SetUiActive(!1);
        var e, t, r, i = ModelManager_1.ModelManager.WeekCardModel.GetWeekCardGiftData();
        void 0 !== i && void 0 !== (r = (e = ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController).GetSingleActivityData()) && void 0 !== (t = ConfigManager_1.ConfigManager.TotalTopUpConfig.GetTotalUpScoreIcon(r.Id)) && (r = i.GetPayShopGoods(), i = e.GetGoodsScore(r.GetGoodsData().Id), this.SLg.SetUiActive(!0), this.SLg.Refresh({
            Tips: "WeekCard_1009",
            IconPath: t,
            Count: i
        }))
    }
    iFi() {
        var e = ModelManager_1.ModelManager.WeekCardModel.GetWeekCardGiftData();
        void 0 !== e && (e = e.GetPayShopGoods(), this.GetText(9).SetText(e.GetDirectPriceText()))
    }
    TryEmitRefreshTips() {
        ControllerHolder_1.ControllerHolder.PayShopController.ClosePayShopGoodDetailPopView(), ControllerHolder_1.ControllerHolder.ConfirmBoxController.CheckIsConfirmBoxOpen() || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshPayShop, 1, !0)
    }
}
exports.WeekCardView = WeekCardView;
//# sourceMappingURL=WeekCardView.js.map