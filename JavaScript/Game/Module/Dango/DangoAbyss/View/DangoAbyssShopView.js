"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DangoAbyssShopView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    ActivityShopGridItem_1 = require("../../../Activity/ActivityContent/Common/ActivityShopGridItem"),
    ActivityShopScrollItem_1 = require("../../../Activity/ActivityContent/Common/ActivityShopScrollItem"),
    CommonCurrencyItemListComponent_1 = require("../../../Common/CommonCurrencyItemListComponent"),
    UiCameraAnimationController_1 = require("../../../UiCameraAnimation/UiCameraAnimationController"),
    DangoAbyssDefine_1 = require("../DangoAbyssDefine"),
    DANGOSHOP = "DangoAbyssShop",
    MODELINDEX = 99,
    CHANGECD = 1800;
class DangoAbyssShopView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ucr = void 0, this.c6c = void 0, this.Dw1 = 0, this.Uw1 = !1, this.Bw1 = 0,
            this.kw1 = void 0, this._5e = () => {
                this.CloseMe()
            }, this.v7t = e => {
                "CommonRewardView" === e && (this.Ow1(), this.qw1(ConfigManager_1.ConfigManager.DangoAbyssConfig
                    .GetBadDangoBuyAni(), !1), this.kw1 = TimerSystem_1.GameplayTimerSystem.Delay(
            () => {
                    this.qw1(ConfigManager_1.ConfigManager.DangoAbyssConfig.GetBadDangoStandAni(), !
                        0)
                }, ConfigManager_1.ConfigManager.DangoAbyssConfig.GetDangoShopBuyTime()))
            }, this.YFi = (e, i, t) => {
                this.Dw1 = 0
            }, this.Gw1 = () => {
                var e = (new Date)
                    .getTime();
                e - this.Bw1 < CHANGECD || (this.Bw1 = e, this.Dw1++, 3 < this.Dw1 ? this.Uw1 || (this.Uw1 = !0,
                    this.qw1(ConfigManager_1.ConfigManager.DangoAbyssConfig
                        .GetBadDangoBadDangoPinkOverAni(), !0), this.Ow1()) : (this.qw1(ConfigManager_1
                        .ConfigManager.DangoAbyssConfig.GetBadDangoBadDangoPinkAni(), !1), this.Ow1(),
                    this.kw1 = TimerSystem_1.GameplayTimerSystem.Delay(() => {
                        this.qw1(ConfigManager_1.ConfigManager.DangoAbyssConfig
                        .GetBadDangoStandAni(), !0)
                    }, ConfigManager_1.ConfigManager.DangoAbyssConfig.GetDangoShopClickTime())))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UILoopScrollViewComponent],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this._5e],
            [4, this.Gw1]
        ]
    }
    GetLoopAudioEventSwitch() {
        return !ModelManager_1.ModelManager.DangoAbyssModel.CheckIfInSmallWorldInstance()
    }
    OnHandleLoadScene() {
        ControllerHolder_1.ControllerHolder.DangoAbyssController.InitAbyssDangoObserver(MODELINDEX)
    }
    OnHandleReleaseScene() {
        ControllerHolder_1.ControllerHolder.DangoAbyssController.DestroyAbyssDangoObserver(MODELINDEX)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshGoods, this.YFi), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CloseView, this.v7t)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshGoods, this.YFi), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.v7t)
    }
    qw1(e, i) {
        ControllerHolder_1.ControllerHolder.DangoAbyssController.RefreshAbyssDangoAnimation(MODELINDEX, e, i)
    }
    Ow1() {
        TimerSystem_1.GameplayTimerSystem.Has(this.kw1) && (TimerSystem_1.GameplayTimerSystem.Remove(this.kw1),
            this.kw1 = void 0)
    }
    async OnBeforeStartAsync() {
        this.ucr = new CommonCurrencyItemListComponent_1.CommonCurrencyItemListComponent(this.GetItem(1));
        var e = this.GetLoopScrollViewComponent(2),
            i = this.GetItem(3),
            i = (this.c6c = new ActivityShopScrollItem_1.ActivityShopScrollItem(e, i, this.GetViewId(),
                ActivityShopGridItem_1.ActivityShopGridItem), await this.c6c.CreateThenShowByActorAsync(e
                .GetOwner()), ModelManager_1.ModelManager.DangoAbyssModel.GetOpenShopId());
        0 < i && (e = ModelManager_1.ModelManager.PayShopModel.GetPayShopInfoMoney(i), await this.ucr
            .SetCurrencyItemList(e))
    }
    PushCameraHandle(e, i, t) {
        UiCameraAnimationController_1.UiCameraAnimationController.PushCameraHandle(DANGOSHOP, this.GetViewId(),
            !0)
    }
    PopCameraHandle(e, i, t, n) {
        UiCameraAnimationController_1.UiCameraAnimationController.PopCameraHandle(DANGOSHOP, i, t, n)
    }
    OnBeforeShow() {
        ControllerHolder_1.ControllerHolder.DangoAbyssController.RefreshAbyssDangoModel(MODELINDEX,
            DangoAbyssDefine_1.BADDANGOID, "MonsterCase2", void 0), this.PushCameraHandle(DANGOSHOP, this
            .GetViewId(), !0);
        var e = ModelManager_1.ModelManager.DangoAbyssModel.GetOpenShopId();
        this.c6c.Refresh(e)
    }
    OnBeforeHide() {
        this.Ow1()
    }
}
exports.DangoAbyssShopView = DangoAbyssShopView;
//# sourceMappingURL=DangoAbyssShopView.js.map
