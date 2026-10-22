"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleOrnamentShowView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
TimeUtil_1 = require("../../Common/TimeUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase");
PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem");
UiLayer_1 = require("../../Ui/UiLayer");
TotalTopUpPayAdditiveTagItem_1 = require("../Activity/ActivityContent/TotalTopUp/View/TotalTopUpPayAdditiveTagItem");
ActivityControllerHolder_1 = require("../Activity/ActivityControllerHolder");
UiCameraInputComponent_1 = require("../Common/UiCamera/UiCameraInputComponent");
ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine");
HelpController_1 = require("../Help/HelpController");
RoleUtils_1 = require("../RoleUi/RoleUtils");
UiCameraControlRotationComponent_1 = require("../UiCamera/UiCameraComponent/UiCameraControlRotationComponent");
UiCameraManager_1 = require("../UiCamera/UiCameraManager");
UiCameraAnimationManager_1 = require("../UiCameraAnimation/UiCameraAnimationManager");
UiCameraHandleData_1 = require("../UiCameraAnimation/UiCameraContext/UiCameraHandleData");
UiSceneManager_1 = require("../UiComponent/UiSceneManager");
UiModelUtil_1 = require("../UiModel/UiModelUtil");
GenericLayout_1 = require("../Util/Layout/GenericLayout");
LguiUtil_1 = require("../Util/LguiUtil");
SkinRewardItemGrid_1 = require("./SkinRewardItemGrid");
SHOP_HELP_ID = 627;
class RoleOrnamentShowView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.OpenParam = void 0;
        this.BIl = void 0;
        this.$XC = void 0;
        this.I8y = void 0;
        this.CameraInputComponent = new UiCameraInputComponent_1.UiCameraInputComponent;
        this.lqe = void 0;
        this.dmo = void 0;
        this.ryp = void 0;
        this.qWt = void 0;
        this.Tu_ = 0;
        this.Iu_ = !1;
        this.y90 = !1;
        this.D3g = void 0;
        this.oyp = () => new SkinRewardItemGrid_1.SkinRewardItemGrid;
        this.$Ge = () =>
        {
            this.CloseMe()
        };
        this.dtt = () =>
        {
            HelpController_1.HelpController.OpenHelpById(SHOP_HELP_ID)
        };
        this.Lyl = () =>
        {
            const i = this.GetItem(28).bIsUIActive;
            i ? this.PlaySequence("UiOut", () =>
            {
                this.IsDestroyOrDestroying || this.GetItem(28).SetUIActive(!i)
            }, !0) : (this.GetItem(28).SetUIActive(!i); this.PlaySequence("UiIn", () =>
            {}, !0));
            this.GetItem(54)?.SetUIActive(i);
            this.x11();
            this.JZC()
        };
        this.zSl = () =>
        {
            var i = this.ryp;
            if (i && i.GetIfCanBuy())
            {
                const t = i.GetPayShopGoods();
                t.SaveRemindState(TimeUtil_1.TimeUtil.GetServerTime());
                this.nyp() ? this.Ryl(t) : ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(229)).FunctionMap.set(2, () =>
                {
                    this.Ryl(t)
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i))
            }
        };
        this.USe = i =>
        {
            this.Og()
        };
        this.syp = () =>
        {
            this.Og()
        };
        this.t3i = (i, t, e) =>
        {
            var r = this.ryp?.GetPayShopGoods()?.GetGoodsId();
            r && i === r && this.Og()
        }
    }
    get S90()
    {
        return void 0 !== this.ryp
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIExtendToggle], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [5, UE.UIText], [6, UE.UIText], [7, UE.UIItem], [8, UE.UIExtendToggle], [9, UE.UIItem], [10, UE.UIHorizontalLayout], [11, UE.UIItem], [14, UE.UITexture], [12, UE.UIText], [13, UE.UIItem], [15, UE.UIText], [16, UE.UIText], [17, UE.UIButtonComponent], [18, UE.UIItem], [19, UE.UIText], [20, UE.UIItem], [21, UE.UIText], [22, UE.UITexture], [23, UE.UITexture], [24, UE.UITexture], [25, UE.UIItem], [26, UE.UITexture], [27, UE.UIItem], [28, UE.UIItem], [29, UE.UIDraggableComponent], [30, UE.UITexture], [31, UE.UIExtendToggle], [32, UE.UIItem], [33, UE.UIItem], [34, UE.UITexture], [35, UE.UIText], [36, UE.UITexture], [37, UE.UIText], [45, UE.UIItem], [46, UE.UIItem], [51, UE.UIItem], [52, UE.UIItem], [53, UE.UIItem], [54, UE.UIItem], [55, UE.UITexture], [56, UE.UIItem], [57, UE.UIText], [58, UE.UIText], [60, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.Lyl], [17;
this.zSl]]
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshGoods; this.t3i), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PayShopGoodsBuy; this.syp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPayItemSuccess; this.USe)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshGoods; this.t3i), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PayShopGoodsBuy; this.syp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPayItemSuccess; this.USe)
    }
    async OnHandlePostLoadSceneAsync(i)
    {
        this.dmo || (this.dmo = await ControllerHolder_1.ControllerHolder.RoleController.LoadUiSceneRoleActorByConfigIdAsync(12; this.I8y; this.BIl); this.IsDestroyOrDestroying) || ((this.dmo.Model?.CheckGetComponent(1))?.SetTransformByTag("RoleCase"), UiSceneManager_1.UiSceneManager.AddUiShowRoomShowActor(this.dmo, !0); this.g4C(); this.F3f())
    }
    async OnBeforeStartAsync()
    {
        var i = ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController?.GetCurrentTagResourcesId() ?? "";
        "" !== i && (this.D3g = new TotalTopUpPayAdditiveTagItem_1.TotalTopUpPayAdditiveTagItem, await this.D3g.CreateByResourceIdAsync(i; this.GetItem(60)))
    }
    OnStart()
    {
        this.Fq();
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.$Ge);
        this.lqe.SetTitleLocalText("UiDynamicTab_222_TabName");
        this.lqe.SetTitleIcon("/Game/Aki/UI/UIResources/Common/Atlas/TabIcon/SP_IconRoleAccessoriesSkin.SP_IconRoleAccessoriesSkin");
        var i = this.S90;
        this.lqe.SetHelpBtnActive(i);
        this.lqe.SetHomeBtnShowState(i), i && this.lqe.SetHelpCallBack(this.dtt);
        this.GetItem(7).SetUIActive(!1);
        this.GetItem(25).SetUIActive(!1);
        this.GetItem(13).SetUIActive(!1);
        this.GetButton(2).RootUIComp.SetUIActive(!1);
        this.GetItem(45)?.SetUIActive(!0);
        this.GetItem(46)?.SetUIActive(!1);
        this.GetItem(54)?.SetUIActive(!1);
        this.GetButton(3)?.RootUIComp.SetUIActive(!1);
        this.GetButton(4)?.RootUIComp.SetUIActive(!1);
        this.GetItem(51)?.SetUIActive(!1);
        this.GetItem(9).SetUIActive(!1);
        this.GetTexture(55).SetUIActive(!0);
        this.GetItem(56).SetUIActive(!1);
        this.GetText(16).SetUIActive(!1);
        this.GetItem(27).SetUIActive(!1);
        this.GetButton(17).RootUIComp.SetUIActive(!1);
        this.qWt = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(10); this.oyp)
    }
    OnBeforeDestroy()
    {
        var i;
        this.dmo && ((i = this.dmo.Model) && UiModelUtil_1.UiModelUtil.RefreshRoleOrnaments(i, void 0, !0), UiSceneManager_1.UiSceneManager.DestroyRoleSystemRoleActor(this.dmo));
        this.dmo = void 0
    }
    OnHandleReleaseScene()
    {
        UiCameraManager_1.UiCameraManager.Get().DestroyUiCameraComponent(UiCameraControlRotationComponent_1.UiCameraControlRotationComponent)
    }
    OnBeforeShow()
    {
        this.dmo?.Model && UiModelUtil_1.UiModelUtil.SetVisible(this.dmo.Model, !0);
        this.x11(!1);
        this.Og();
        this.CameraInputComponent.Start();
        this.CameraInputComponent.TryActivate();
        this.ZZC()
    }
    OnAfterHide()
    {
        this.dmo?.Model && UiModelUtil_1.UiModelUtil.SetVisible(this.dmo.Model, !1)
    }
    OnBeforeHide()
    {
        this.CameraInputComponent.End()
    }
    Fq()
    {
        this.$XC = this.OpenParam.OrnamentId;
        this.ryp = this.OpenParam.BuyDetailData;
        let i = this.OpenParam.SkinId;
        if (void 0 === i)
        {
            var t = ModelManager_1.ModelManager.RoleOrnamentModel.GetRoleOrnamentData(this.$XC).GetRoleSkinIds();
            for (const r of t)
            {
                var e = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(r).GetRoleId();
                if (!ModelManager_1.ModelManager.RoleModel.IsMainRole(e))
                {
                    i = r;
                    break
                }
                if (e === ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId())
                {
                    i = r;
                    break
                }
            }
            this.BIl = i ?? t[0]
        }
        else this.BIl = i;
        this.I8y = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(this.BIl).GetRoleId(), void 0 === this.OpenParam.SkinId && UiSceneManager_1.UiSceneManager.HasRoleSystemRoleActor() && (t = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor()?.Model?.CheckGetComponent(13)) && t.RoleConfigId === this.I8y && (this.BIl = t.RoleSkinId)
    }
    x11(i = !0)
    {
        let t = "";
        var e = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(this.$XC);
        r = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(this.BIl);
        e = this.eep() ? e.HideUiCamera : e.UiCamera;
        t = !ModelManager_1.ModelManager.RoleModel.IsMainRole(r.RoleId) || 1 === ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleById(r.RoleId).Gender ? e[0] : e[1];
        const s = "RoleOrnamentShowView";
        r = UiCameraHandleData_1.UiCameraHandleData.NewByHandleName(t);
        r.ViewName = t;
        r.OwnerViewName = s, i ? (UiLayer_1.UiLayer.SetShowMaskLayer(s, !0), UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandle(r, !0, !0, "1001", !0, () =>
        {
            UiLayer_1.UiLayer.SetShowMaskLayer(s, !1)
        })) : UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandle(r, !1, !1)
    }
    U9m()
    {
        var i = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(this.$XC);
        let t = this.eep() ? i.HideUiCameraConfig : i.UiCameraConfig;
        t = t || ConfigManager_1.ConfigManager.PayShopConfig.GetBuySkinDetailRoleCameraConfigId();
        var i = this.eep() ? i.HideUiCameraOffsetConfig : i.UiCameraOffsetConfig;
        e = ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraConfig(t);
        i = i ? ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraOffsetConfig(i) : void 0;
        r = this.dmo.D_K2_GetActorLocation();
        return {
            DragComponent: this.GetDraggable(29),
            CameraSettingConfig: e,
            CameraOffsetConfig: i,
            SourceLocation: r
        }
    }
    F3f()
    {
        var i = this.U9m();
        this.CameraInputComponent.InitData(i);
        this.CameraInputComponent.CanCameraInput = this.tep()
    }
    JZC()
    {
        var i = this.U9m();
        this.CameraInputComponent.UpdateData(i);
        this.CameraInputComponent.CanCameraInput = this.tep()
    }
    Og()
    {
        var i;
        this.$XC && (this.ryp?.GetPayShopGoods()?.SaveRemindState(TimeUtil_1.TimeUtil.GetServerTime()); i = ModelManager_1.ModelManager.RoleOrnamentModel.GetRoleOrnamentData(this.$XC); this.GetItem(33).SetUIActive(!1); this.GetItem(32).SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5); i.GetName()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6); i.GetSubTitle()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12); i.GetBgDescription()); this.SetTextureByPath(i.GetPreviewTextureInBuyView(); this.GetTexture(23)); this.SetTextureByPath(i.GetBuyPreviewQualityBgPath(); this.GetTexture(22)); this.GetItem(18).SetUIActive(!1); this.GetItem(20).SetUIActive(!1); this.ayp(); this.KWt(); this.hyp())
    }
    KWt()
    {
        var i = this.ryp;
        t = [];
        for (const s of i?.GetOtherReward() ?? [])
        {
            var e = new SkinRewardItemGrid_1.SkinRewardData;
            e.ItemData = s;
            e.FinishState = !!i && !i.GetIfCanBuy(), t.push(e)
        }
        var r = 0 !== t.length;
        this.qWt?.SetActive(r);
        this.GetItem(9).SetUIActive(r), r && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(50), "PrefabTextitem_RoleSkinExtraAcquisition_Text"); this.qWt?.RefreshByData(t))
    }
    hyp()
    {
        var i = this.GetItem(56);
        t = this.GetText(57);
        e = this.ryp;
        !e || (e = e.GetCurrentGoodsData()).HasDiscount() || !e.InUnPermanentSellTime() ? i.SetUIActive(!1) : (i.SetUIActive(!0); t.SetUIActive(!0), "string" == typeof (e = e.GetEndTimeRemainData()) ? t.SetText(e) : LguiUtil_1.LguiUtil.SetLocalText(t, e.TextId, e.TimeValue))
    }
    g4C()
    {
        var i;
        !this.IsDestroyOrDestroying && this.dmo && (i = [UiModelUtil_1.UiModelUtil.BuildOrnamentModelContext(this.BIl; this.$XC)]; this.dmo.Model?.CheckGetComponent(24)?.RefreshModels(i))
    }
    tep()
    {
        var i = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(this.$XC);
        return this.eep() ? i.AllowHideUiCameraRotate : i.AllowUiCameraRotate
    }
    eep()
    {
        return 1 === this.GetExtendToggle(1).GetToggleState()
    }
    ZZC()
    {
        ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(this.$XC).UiRoleState ? ControllerHolder_1.ControllerHolder.RoleController.PlayRoleMontage(13) : (ControllerHolder_1.ControllerHolder.RoleController.SetInstantAttributeBlend(RoleUtils_1.RoleUtils.NeedInstantAttributeBlend(this.I8y)), ControllerHolder_1.ControllerHolder.RoleController.PlayRoleMontage(3))
    }
    OnTick(i)
    {
        var t, e, r;
        this.S90 && (e = this.ryp.GetCurrentGoodsData()) && (r = e.GetGoodsData()?.Id ?? 0; t = e.HasDiscount(); e = e.InSellTime(); this.Tu_ !== r && (this.Tu_ = r; this.Iu_ = t; this.y90 = e); this.Iu_ === t && this.y90 === e || (this.Iu_ = t; this.y90 = e, (r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(131)).FunctionMap.set(1, () =>
        {
            this.CloseMe()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r)))
    }
    nyp()
    {
        var i = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(this.BIl)?.GetRoleId();
        return !i || void 0 !== ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(i)
    }
    Ryl(i)
    {
        i.IfPayGift() ? ControllerHolder_1.ControllerHolder.PayGiftController.SdkPay(i.GetGoodsId()) : ControllerHolder_1.ControllerHolder.PayShopController.OpenBuyViewByGoodsId(i)
    }
    Oyl(i)
    {
        i ? (i = i.GetIfCanBuy(); this.GetButton(17).RootUIComp.SetUIActive(i)) : this.GetButton(17).RootUIComp.SetUIActive(!1)
    }
    Ywn(i)
    {
        i ? (i = i.GetIfCanBuy(); this.GetItem(27).SetUIActive(!i)) : this.GetItem(27).SetUIActive(!1)
    }
    Nyl(i)
    {
        i ? (i = this.nyp(); this.GetItem(13).SetUIActive(!i)) : this.GetItem(13).SetUIActive(!1)
    }
    syl()
    {
        var i;
        t = this.GetTexture(14);
        t && this.ryp ? (i = this.ryp.GetIfDirect(); t.SetUIActive(!i), i || (i = this.ryp.GetPriceData(); this.SetItemIcon(t, i.CurrencyId))) : t?.SetUIActive(!1)
    }
    ayp()
    {
        var i;
        this.ryp ? (i = this.ryp.GetIfCanBuy(); this.GetItem(51).SetUIActive(i); this.syl(); i = this.ryp.GetIfDirect(); this.GetText(58).SetUIActive(i); this.GetText(15).SetUIActive(!0), i ? (i = this.ryp.GetDirectPriceText(); this.GetText(15).SetText(i)) : (i = this.ryp.GetPriceData(); this.GetText(15).SetText(i.NowPrice.toString())); this.Oyl(this.ryp); this.Ywn(this.ryp); this.Nyl(this.ryp); this.D3g?.RefreshByGoodsId(this.ryp.GetCurrentGoodsData().GetGoodsId())) : this.GetItem(51).SetUIActive(!1)
    }
}
exports.RoleOrnamentShowView = RoleOrnamentShowView;
//# sourceMappingURL=RoleOrnamentShowView.js.map
