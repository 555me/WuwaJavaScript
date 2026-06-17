"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorSkinBuyDetailView = void 0;
const UE = require("ue"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem"),
    TotalTopUpDefine_1 = require("../Activity/ActivityContent/TotalTopUp/TotalTopUpDefine"),
    TotalTopUpPayAdditiveTagItem_1 = require(
    "../Activity/ActivityContent/TotalTopUp/View/TotalTopUpPayAdditiveTagItem"),
    UiCameraInputComponent_1 = require("../Common/UiCamera/UiCameraInputComponent"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    HelpController_1 = require("../Help/HelpController"),
    MotorcycleUiModelUtil_1 = require("../Motorcycle/Model/MotorcycleUiModelUtil"),
    GenericLayout_1 = require("../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../Util/LguiUtil"),
    SkinRewardItemGrid_1 = require("./SkinRewardItemGrid"),
    MOTORCYCLE_SHOP_ROOT_VIEW_CAMERA_CONFIG_ID = "摩托车贴纸商城",
    MOTOR_SHOP_HELP_ID = 478,
    MOTOR_FIXED_FRAME_ID = 89400001;
class MotorSkinBuyDetailView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.C0t = void 0, this.Tu_ = 0, this.CameraInputComponent =
            new UiCameraInputComponent_1.UiCameraInputComponent, this.x01 = void 0, this.lqe = void 0, this
            .Iu_ = !1, this.U01 = !1, this.c3a = void 0, this.N7f = void 0, this.eSf = !1, this.D3g = void 0,
            this.x3g = 0, this.W2e = () => {
                return new SkinRewardItemGrid_1.SkinRewardItemGrid
            }, this.$Ge = () => {
                this.CloseMe()
            }, this.V7f = () => {
                ControllerHolder_1.ControllerHolder.PayShopController.OpenBuySkinDetailView(this.C0t
                    .GetCurrentGoodsData()
                    .GetCurrentGoodsData())
            }, this.Lyl = () => {
                this.eSf = !this.eSf;
                const t = this.eSf;
                t ? this.PlaySequence("UiOut", () => {
                    this.IsDestroyOrDestroying || this.GetItem(3)
                        .SetUIActive(!t)
                }, !0) : (this.GetItem(3)
                    .SetUIActive(!t), this.PlaySequence("UiIn", () => {}, !0))
            }, this.mmo = t => {
                t.HandleName === this.x01 && (this.x01 = void 0, this.U01 || (this.U01 = !0))
            }, this.dtt = () => {
                HelpController_1.HelpController.OpenHelpById(MOTOR_SHOP_HELP_ID)
            }, this.USe = () => {
                this.Og()
            }, this.t3i = t => {
                t === this.C0t.GetCurrentGoodsData()
                    ?.GetCurrentGoodsData()
                    .GetGoodsId() && this.Og()
            }
    }
    GetViewData() {
        return this.C0t
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIDraggableComponent],
            [1, UE.UIExtendToggle],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIHorizontalLayout],
            [9, UE.UIItem],
            [10, UE.UIHorizontalLayout],
            [11, UE.UIItem],
            [12, UE.UIText],
            [13, UE.UIButtonComponent],
            [14, UE.UIHorizontalLayout],
            [15, UE.UIText],
            [16, UE.UIText],
            [17, UE.UIItem],
            [18, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.Lyl],
            [13, this.V7f]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivateUiCameraAnimationHandle, this.mmo),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshGoods, this.t3i), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnPayItemSuccess, this.USe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivateUiCameraAnimationHandle, this.mmo),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshGoods, this.t3i), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnPayItemSuccess, this.USe)
    }
    async OnBeforeStartAsync() {
        this.D3g = new TotalTopUpPayAdditiveTagItem_1.TotalTopUpPayAdditiveTagItem, await this.D3g
            .CreateByResourceIdAsync("UiItem_CumulativeRechargeScoreTag", this.GetItem(18))
    }
    OnStart() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(2)), this.lqe.SetCloseCallBack(this
            .$Ge), this.C0t = this.OpenParam, this.lqe.SetHelpBtnActive(!0), this.lqe.SetHelpCallBack(this.dtt),
            this.GetExtendToggle(1)
            ?.RootUIComp.SetUIActive(!0), this.c3a = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(
                8), this.W2e), this.N7f = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(10), this
                .W2e), this.x3g = this.C0t.GetCurrentGoodsData()
            ?.GetCurrentGoodsData()
            ?.GetGoodsId() ?? 0, this.D3g?.RefreshByGoodsId(this.x3g)
    }
    OnHandleLoadScene() {
        this.H7f(), this.F3f()
    }
    H7f() {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.CreateMotor(), this.w8g()
    }
    F3f() {
        var t = ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraConfig(
                MOTORCYCLE_SHOP_ROOT_VIEW_CAMERA_CONFIG_ID),
            i = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("RoleCase"),
                1)
            .D_K2_GetActorLocation(),
            t = {
                DragComponent: this.GetDraggable(0),
                CameraSettingConfig: t,
                SourceLocation: i
            };
        this.CameraInputComponent.InitData(t)
    }
    w8g() {
        var t = this.OpenParam.GetCurrentGoodsData()
            ?.GetMainReward() ?? [];
        let i = 0,
            e = MOTOR_FIXED_FRAME_ID;
        var o = [],
            s = [];
        for (const h of t) {
            TotalTopUpDefine_1.TotalTopUpUtil.Debug("检查主奖励道具", ["ItemId", h[0].ItemId]);
            var r = h[0].ItemId,
                n = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(r);
            27 === n ? i = r : 25 === n ? e = r : 21 === n ? o.push(r) : 26 === n && s.push(r)
        }
        i ? MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorBySkinId(i) : (t = {
            FrameId: e,
            StickerIds: o,
            DecorationIds: s
        }, MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorByParam(t))
    }
    OnBeforeShow() {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetSoarWingEnabled(!0), MotorcycleUiModelUtil_1
            .MotorcycleUiModelUtil.ShowMotor(!0), this.w8g(), this.Og()
    }
    Og() {
        var t, i = this.C0t,
            e = i?.GetCurrentGoodsData(),
            o = e?.GetMotorSkinData();
        i && e && o && (o = o.GetMotorSkinShow()) && (e.GetCurrentGoodsData()
            .SaveRemindState(TimeUtil_1.TimeUtil.GetServerTime()), e = e.GetIfCanBuy(), this.GetText(15)
            .SetUIActive(e), this.GetButton(13)
            .RootUIComp.SetUIActive(e), this.GetItem(17)
            .SetUIActive(!e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), o.Name), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(5), o.TypeDescription), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(12), o.Desc ?? ""), o = i.GetDiscountText(), this.GetText(16)
            .SetUIActive("" !== o), this.GetText(16)
            .SetText(o), this.fZf(i), o = i.GetIfDirect(), t = i.GetPriceData(), o ? this.GetText(15)
            .SetText(i.GetDirectPriceText()) : t && this.GetText(15)
            .SetText(t.NowPrice.toString()), (o = t?.OriginalPrice) && this.GetText(15)
            .SetText(`<s>${o.toString()}</s>`), this.eMt(this.C0t), this.KWt(this.C0t), e ? this.D3g
            ?.RefreshByGoodsId(this.x3g) : this.D3g?.SetUiActive(!1))
    }
    fZf(t) {
        var t = t.GetCurrentGoodsData()
            ?.GetCurrentGoodsData()
            .GetCountDownData();
        t && (0 === t[2] ? this.GetItem(6)
            .SetUIActive(!1) : (t = t[1], this.GetItem(6)
                .SetUIActive(!0), "string" == typeof t ? this.GetText(7)
                ?.SetText(t) : LguiUtil_1.LguiUtil.SetLocalText(this.GetText(7), t.TextId, t.TimeValue)))
    }
    eMt(t) {
        var i = [];
        for (const o of t.GetCurrentGoodsData()
                .GetMainReward()) {
            var e = new SkinRewardItemGrid_1.SkinRewardData;
            e.ItemData = o, e.FinishState = !t.GetCurrentGoodsData()
                .GetIfCanBuy(), i.push(e)
        }
        this.c3a?.RefreshByData(i)
    }
    KWt(t) {
        var i, e = t.GetCurrentGoodsData()
            .GetOtherReward();
        e && ((i = new SkinRewardItemGrid_1.SkinRewardData)
            .ItemData = e, i.FinishState = !t.GetCurrentGoodsData()
            .GetIfCanBuy(), this.N7f?.RefreshByData([i]))
    }
    OnAfterShow() {
        this.CameraInputComponent.Start(), this.CameraInputComponent.TryActivate()
    }
    OnTick(t) {
        var i, e = this.C0t?.GetCurrentGoodsData()
            ?.GetCurrentGoodsData();
        e && (e.NeedDown() ? ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(131))
                .FunctionMap.set(1, () => {
                    this.CloseMe()
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)) : this
            .Tu_ !== e.GetGoodsData()
            ?.Id ? (this.Tu_ = e.GetGoodsData()
                .Id, this.Iu_ = e.HasDiscount()) : (i = e?.HasDiscount(), this.Iu_ !== i && this.Tu_ === e
                .GetGoodsData()
                ?.Id && (this.Iu_ = i, (e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(131))
                    .FunctionMap.set(2, () => {
                        this.Og()
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))))
    }
    OnBeforeHide() {
        this.CameraInputComponent.End(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.SetSoarWingEnabled(!1),
            MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotor(!1)
    }
    OnHandleReleaseScene() {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.DestroyMotor()
    }
}
exports.MotorSkinBuyDetailView = MotorSkinBuyDetailView;
//# sourceMappingURL=MotorSkinBuyDetailView.js.map
