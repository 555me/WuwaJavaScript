"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorcycleDiyRootView = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../Core/Common/Info");
Time_1 = require("../../../../../../Core/Common/Time");
CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
UiLayerType_1 = require("../../../../../Ui/Define/UiLayerType");
UiLayer_1 = require("../../../../../Ui/UiLayer");
UiModel_1 = require("../../../../../Ui/UiModel");
ButtonItem_1 = require("../../../../Common/Button/ButtonItem");
CommonTabComponentData_1 = require("../../../../Common/TabComponent/CommonTabComponentData");
CommonTabData_1 = require("../../../../Common/TabComponent/CommonTabData");
CommonTabTitleData_1 = require("../../../../Common/TabComponent/CommonTabTitleData");
TabComponentWithCaptionItem_1 = require("../../../../Common/TabComponent/TabComponentWithCaptionItem");
TabViewComponent_1 = require("../../../../Common/TabComponent/TabViewComponent");
UiCameraInputComponent_1 = require("../../../../Common/UiCamera/UiCameraInputComponent");
UiCameraAnimationManager_1 = require("../../../../UiCameraAnimation/UiCameraAnimationManager");
MotorcycleTabItem_1 = require("../../../Develop/TabItem/MotorcycleTabItem");
MotorcycleUiModelUtil_1 = require("../../../Model/MotorcycleUiModelUtil");
MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine");
class MotorcycleDiyRootView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.yvt = [];
        this.Ivt = void 0;
        this.Tvt = void 0;
        this.L6e = void 0;
        this.TDe = void 0;
        this.rSf = void 0;
        this.CameraInputComponent = new UiCameraInputComponent_1.UiCameraInputComponent;
        this.dIf = !0;
        this.mIf = !0;
        this.rmo = void 0;
        this.lIg = 0;
        this._Ig = 0;
        this.SHg = !1;
        this.DYg = !1;
        this.R6e = (e, i) =>
        {
            var t = new MotorcycleTabItem_1.MotorcycleTabItem;
            return t.OnRegisterViewCallback = e =>
            {
                e && (e.OnTabCameraClick = this.uPg; e.OnSelectItemClick = this.LDp)
            }, t
        };
        this.uPg = e =>
        {
            this.lIg = e;
            this.fIf(e);
            this.Ezf()
        };
        this.Bpt = e =>
        {
            var i;
            return !!Info_1.Info.IsInGamepad() || (i = CommonParamById_1.configCommonParamById.GetIntConfig("panel_interval_time"), !this.L6e) || Time_1.Time.Now - this.L6e >= i
        };
        this.pqe = e =>
        {
            this.L6e = Time_1.Time.Now;
            var i = this.yvt[e];
            t = i.ChildViewName;
            e = this.Ivt.GetTabItemByIndex(e);
            0 < this._Ig ? (this.Tvt.ToggleCallBack(i, t, e; this._Ig); this._Ig = 0) : this.Tvt.ToggleCallBack(i, t, e);
            this.rmo = t
        };
        this.yqe = e =>
        {
            e = this.yvt[e];
            return new CommonTabData_1.CommonTabData(e.Icon, new CommonTabTitleData_1.CommonTabTitleData(e.TabName))
        };
        this.Kmf = () =>
        {
            this.rSf.SetEnableClick(!1)
        };
        this.LDp = (e, i, t) =>
        {
            this.oSf(e, i, t)
        };
        this.gIf = () =>
        {
            this.mIf = !this.mIf;
            this.fIf(3);
            this.Ezf()
        };
        this.sSf = () =>
        {
            var e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerIdList();
            ControllerHolder_1.ControllerHolder.MotorcycleDiyController.EquipMotorStickerRequest(e)
        };
        this.tSf = () =>
        {
            this.dIf = !this.dIf;
            const e = this.dIf;
            e ? (this.GetItem(0).SetUIActive(e); this.PlaySequence("UiIn", () =>
            {}, !0); this.CameraInputComponent.End()) : (this.PlaySequence("UiOut", () =>
            {
                this.GetItem(0).SetUIActive(e)
            }, !0); this.CameraInputComponent.Start(); this.CameraInputComponent.TryActivate());
            this.fIf(this.lIg)
        };
        this.CloseClick = () =>
        {
            this.SHg ? (ModelManager_1.ModelManager.MotorcycleDiyModel.ResetSelectedItemInfo(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadEquippedMotor(() =>
            {
                this.CloseMe()
            })) : this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIExtendToggle], [4, UE.UIButtonComponent], [5, UE.UIExtendToggle], [6, UE.UIDraggableComponent]];
        this.BtnBindInfo = [[3;
this.gIf], [5;
this.tSf]]
    }
    async OnBeforeStartAsync()
    {
        var e = this.OpenParam;
        e && (this.rmo = e.OpenTabView; this._Ig = e.PartTabIndex ?? 0; this.SHg = e.IsNeedResetMotor ?? !1);
        this.InitTabComponent();
        this.rSf = new ButtonItem_1.ButtonItem, await this.rSf.CreateThenShowByActorAsync(this.GetButton(4).RootUIComp.GetOwner());
        this.rSf.SetFunction(this.sSf);
        this.rSf.SetUiActive(!1)
    }
    OnHandleLoadScene()
    {
        var e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedFrameId();
        i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerIdList(!1);
        t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedDecorationIdList(!1);
        e = (MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.CreateMotor(),
        {
            FrameId: e,
            StickerIds: i,
            DecorationIds: t
        });
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorByParam(e)
    }
    OnBeforeShow()
    {
        var e;
        this.RefreshTabListAsync();
        this.F3f(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotor(!0);
        this.Tvt && (e = this.Tvt.GetCurrentTabView()) && (e.RefreshItemScrollView(), e.OnTabCameraClick?.(this.lIg)), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.IsMotorCreated() && (e = {
            FrameId: ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedFrameId(),
            StickerIds: ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerIdList(!1),
            DecorationIds: ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedDecorationIdList(!1)
        }, MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorByParam(e))
    }
    OnBeforeHide()
    {
        "MotorcycleRootView" !== UiModel_1.UiModel.GetTopView(UiLayerType_1.ELayerType.Normal)?.Info?.Name && MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ClearMotorBuff(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotor(!1)
    }
    OnHandleReleaseScene()
    {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.DestroyMotor()
    }
    OnBeforeDestroy()
    {
        this.Ivt && (this.Ivt.Destroy(); this.Ivt = void 0);
        this.Tvt && (this.Tvt.DestroyTabViewComponent(); this.Tvt = void 0)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorDiyInfoUpdate; this.Kmf)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorDiyInfoUpdate; this.Kmf)
    }
    InitTabComponent()
    {
        var e = new CommonTabComponentData_1.CommonTabComponentData(this.R6e; this.pqe; this.yqe);
        this.Ivt = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(1), e; this.CloseClick);
        this.L6e = void 0;
        this.Ivt.SetCanChange(this.Bpt);
        this.Tvt = new TabViewComponent_1.TabViewComponent(this.GetItem(2))
    }
    F3f()
    {
        var e, i;
        this.DYg || (i = ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraConfig(MotorcycleDiyDefine_1.MOTORCYCLE_DIY_ROOT_VIEW_CAMERA_CONFIG_ID); e = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("RoleCase"), 1).D_K2_GetActorLocation(); i = {
            DragComponent: this.GetDraggable(6),
            CameraSettingConfig: i,
            SourceLocation: e
        }; this.CameraInputComponent.InitData(i); this.DYg = !0)
    }
    async RefreshTabListAsync()
    {
        UiLayer_1.UiLayer.SetShowMaskLayer("RefreshTabListAsync", !0);
        var e, i;
        t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetMotorDiyTabList("MotorcycleDiyRootView");
        o = this.yvt.toString() !== t.toString();
        r = (this.yvt = t; this.yvt.length);
        a = this.Ivt.CreateTabItemDataByLength(r);
        for (let e = 0; e < r; e++)
        {
            var n = this.yvt[e].ChildViewName;
            a[e].RedDotName = this.GetRedDotName(n)
        }
        await this.Ivt.RefreshTabItemAsync(a, o).finally(() =>
        {
            UiLayer_1.UiLayer.SetShowMaskLayer("RefreshTabListAsync", !1)
        });
        for ([e, i] of this.Ivt.GetTabItemMap())
        {
            var s = this.yvt[e].ChildViewName;
            s = this.GetPreviewRedDotName(s);
            s && i.BindPreviewRedDot(s)
        }
        if (o)
        {
            let i = 0;
            for (let e = 0; e < this.yvt.length; e++)
                if (this.yvt[e].ChildViewName === this.rmo)
                {
                    i = e;
                    break
                } this.Ivt.SelectToggleByIndex(i, !0)
        }
        else this.Tvt?.SetCurrentTabViewState(!0)
    }
    GetRedDotName(e)
    {
        return "MotorcycleDiyFrameTabView" === e ? "MotorcycleDiyFrameTab" : "MotorcycleDiyStickerTabView" === e ? "MotorcycleDiyStickerTab" : "MotorcycleDiyDecorationTabView" === e ? "MotorcycleDiyDecorationTab" : void 0
    }
    GetPreviewRedDotName(e)
    {
        return "MotorcycleDiyFrameTabView" === e ? "MotorcycleDiyFramePreTab" : "MotorcycleDiyStickerTabView" === e ? "MotorcycleDiyStickerPreTab" : "MotorcycleDiyDecorationTabView" === e ? "MotorcycleDiyDecorationPreTab" : void 0
    }
    oSf(e, i, t)
    {
        3 === e || 1 === e ? this.GetExtendToggle(3).RootUIComp.SetUIActive(!1) : this.GetExtendToggle(3).RootUIComp.SetUIActive(3 === i)
    }
    n8_()
    {
        this.TDe && (TimerSystem_1.RealTimeTimerSystem.Remove(this.TDe); this.TDe = void 0)
    }
    Ezf()
    {
        this.n8_();
        var e = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorDiyChangeBPartDelay");
        void 0 !== e && (UiLayer_1.UiLayer.SetShowMaskLayer("DiyChangeBPartPos", !0); this.TDe = TimerSystem_1.RealTimeTimerSystem.Delay(() =>
        {
            this.n8_(), UiLayer_1.UiLayer.SetShowMaskLayer("DiyChangeBPartPos", !1)
        }, 1e3 * e))
    }
    fIf(i)
    {
        let t = void 0;
        if ("MotorcycleDiyFrameTabView" === this.rmo ? t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFramePartConfig() : "MotorcycleDiyStickerTabView" === this.rmo ? 0 < i && (t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerPartConfig(i)) : "MotorcycleDiyDecorationTabView" === this.rmo && 0 < i && (t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationPartConfig(i)), t && !(t.CameraIds.length <= 0))
        {
            const o = [];
            (this.dIf ? t.CameraIds : t.DetailCameraIds).forEach((e, i) =>
            {
                o.push(e)
            });
            let e = o[0];
            3 === i && (e = this.mIf ? o[0] : o[1]);
            this.CameraInputComponent.CanCameraInput = !this.dIf, UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(e, !0, !0, "1001")
        }
    }
}
exports.MotorcycleDiyRootView = MotorcycleDiyRootView;
//# sourceMappingURL=MotorcycleDiyRootView.js.map
