"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialItemSummonShowView = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
UiLayer_1 = require("../../../Ui/UiLayer");
ButtonItem_1 = require("../../Common/Button/ButtonItem");
UiCameraInputComponent_1 = require("../../Common/UiCamera/UiCameraInputComponent");
HelpController_1 = require("../../Help/HelpController");
RouletteController_1 = require("../../Roulette/RouletteController");
UiCameraControlRotationComponent_1 = require("../../UiCamera/UiCameraComponent/UiCameraControlRotationComponent");
UiCameraManager_1 = require("../../UiCamera/UiCameraManager");
UiCameraAnimationManager_1 = require("../../UiCameraAnimation/UiCameraAnimationManager");
UiCameraHandleData_1 = require("../../UiCameraAnimation/UiCameraContext/UiCameraHandleData");
LguiUtil_1 = require("../../Util/LguiUtil");
SpecialItemSummonUiModelUtil_1 = require("./SpecialItemSummonUiModelUtil");
SUMMON_CASE_TAG = "SummonCase";
CAMERA_CONFIG_ID = "藏品预览界面";
CAMERA_HANDLE_NAME = "Cam_Summon";
VIEW_NAME = "SpecialItemSummonShowView";
LOOP_SECTION = "Loop";
DEFAULT_SECTION = "Default";
CAPTION_TITLE_KEY = "SummonPreview";
CAPTION_ICON_RESOURCE_ID = "SummonPreviewTitle_Icon";
ASSEMBLE_BUTTON_TEXT_KEY = "GoToSummonAssemble";
EFFECT_PREVIEW_ENABLE_TEXT_KEY = "PrefabTextItem_2948403725_Text";
EFFECT_PREVIEW_DISABLE_TEXT_KEY = "SummonPreviewIng";
HELP_GROUP_ID = 672;
SECTION_CHECK_INTERVAL = .2;
disableNodeList = [2, 3, 4, 6, 7, 8, 9, 13, 31, 45, 46, 47, 50, 38, 52];
class SpecialItemSummonShowView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.ETt = 0;
        this.CameraInputComponent = new UiCameraInputComponent_1.UiCameraInputComponent;
        this.TUM = !1;
        this.RUM = 0;
        this.wUM = "";
        this.LUM = void 0;
        this.PUM = void 0;
        this.bUM = () =>
        {
            "" !== this.wUM && (SpecialItemSummonUiModelUtil_1.SpecialItemSummonUiModelUtil.PlayDisplayMontage(this.wUM, LOOP_SECTION); this.DUM(!0))
        };
        this.$Ge = () =>
        {
            this.CloseMe()
        };
        this.dtt = () =>
        {
            HelpController_1.HelpController.OpenHelpById(HELP_GROUP_ID)
        };
        this.AUM = () =>
        {
            RouletteController_1.RouletteController.OpenAssemblyView(0, void 0, void 0; this.ETt, !0)
        };
        this.Lyl = () =>
        {
            const e = this.GetItem(28).bIsUIActive;
            e ? this.PlaySequence("UiOut", () =>
            {
                this.IsDestroyOrDestroying || this.GetItem(28).SetUIActive(!e)
            }, !0) : (this.GetItem(28).SetUIActive(!e); this.PlaySequence("UiIn", () =>
            {}, !0)), (this.CameraInputComponent.CanCameraInput = e) || (this.x11(); this.JZC())
        };
        this.UUM = () =>
        {
            SpecialItemSummonUiModelUtil_1.SpecialItemSummonUiModelUtil.JumpToDisplaySection(this.wUM, DEFAULT_SECTION);
            this.DUM(!1);
            this.TUM = !0;
            this.RUM = 0
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIExtendToggle], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [12, UE.UIText], [13, UE.UIItem], [28, UE.UIItem], [29, UE.UIDraggableComponent], [31, UE.UIItem], [45, UE.UIItem], [46, UE.UIItem], [47, UE.UIItem], [50, UE.UIItem], [51, UE.UIItem], [52, UE.UIItem], [59, UE.UIItem], [17, UE.UIItem], [38, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.Lyl]]
    }
    async OnBeforeStartAsync()
    {
        this.LUM = new ButtonItem_1.ButtonItem, await this.LUM.CreateByActorAsync(this.GetItem(17).GetOwner());
        this.LUM.SetLocalTextNew(ASSEMBLE_BUTTON_TEXT_KEY);
        this.LUM.SetFunction(this.AUM);
        this.PUM = new ButtonItem_1.ButtonItem, await this.PUM.CreateByActorAsync(this.GetItem(59).GetOwner());
        this.PUM.SetFunction(this.UUM)
    }
    OnStart()
    {
        this.ETt = this.OpenParam;
        this.wUM = this.BUM();
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.$Ge);
        this.lqe.SetTitleLocalText(CAPTION_TITLE_KEY);
        this.lqe.SetTitleIconByResourceId(CAPTION_ICON_RESOURCE_ID);
        this.lqe.SetHelpBtnActive(!0);
        this.lqe.SetHelpCallBack(this.dtt);
        this.xUM();
        this.kUM();
        this.Og()
    }
    kUM()
    {
        this.PUM?.SetUiActive(!0);
        this.PUM?.SetEnableClick(!1);
        this.PUM?.SetLocalTextNew(EFFECT_PREVIEW_DISABLE_TEXT_KEY)
    }
    xUM()
    {
        for (const e of disableNodeList) this.GetItem(e)?.SetUIActive(!1)
    }
    OnHandlePostLoadScene(e)
    {
        SpecialItemSummonUiModelUtil_1.SpecialItemSummonUiModelUtil.CreateSummon(), SpecialItemSummonUiModelUtil_1.SpecialItemSummonUiModelUtil.SetTransform(SUMMON_CASE_TAG);
        this.F3f()
    }
    OnBeforeShow()
    {
        this.x11(!1), SpecialItemSummonUiModelUtil_1.SpecialItemSummonUiModelUtil.ShowSummon(!0);
        var e = this.GUM();
        0 < e ? SpecialItemSummonUiModelUtil_1.SpecialItemSummonUiModelUtil.LoadSummon(e; this.wUM; this.bUM) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCommon", 96, "[SpecialItemSummon] modelId<=0 跳过加载模型");
        this.CameraInputComponent.Start();
        this.CameraInputComponent.TryActivate()
    }
    OnBeforeHide()
    {
        this.CameraInputComponent.End()
    }
    OnHandleReleaseScene()
    {
        UiCameraManager_1.UiCameraManager.Get().DestroyUiCameraComponent(UiCameraControlRotationComponent_1.UiCameraControlRotationComponent), SpecialItemSummonUiModelUtil_1.SpecialItemSummonUiModelUtil.DestroySummon()
    }
    x11(e = !0)
    {
        var i = UiCameraHandleData_1.UiCameraHandleData.NewByHandleName(CAMERA_HANDLE_NAME);
        i.ViewName = CAMERA_HANDLE_NAME;
        i.OwnerViewName = VIEW_NAME, e ? (UiLayer_1.UiLayer.SetShowMaskLayer(VIEW_NAME, !0), UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandle(i, !0, !0, "1001", !0, () =>
        {
            UiLayer_1.UiLayer.SetShowMaskLayer(VIEW_NAME, !1)
        })) : UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandle(i, !1, !1)
    }
    U9m()
    {
        var e = ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraConfig(CAMERA_CONFIG_ID);
        i = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(SUMMON_CASE_TAG), 1);
        return {
            DragComponent: this.GetDraggable(29),
            CameraSettingConfig: e,
            SourceLocation: i.D_K2_GetActorLocation()
        }
    }
    F3f()
    {
        this.CameraInputComponent.InitData(this.U9m());
        this.CameraInputComponent.CanCameraInput = !1
    }
    JZC()
    {
        this.CameraInputComponent.UpdateData(this.U9m())
    }
    Og()
    {
        this.OUM();
        var e = ConfigManager_1.ConfigManager.InventoryConfig?.GetItemConfigData(this.ETt);
        e ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), e.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), e.BgDescription ?? "")) : (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), ""), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), ""))
    }
    OUM()
    {
        var e = 0 < (ModelManager_1.ModelManager.InventoryModel?.GetItemCountByConfigId(this.ETt) ?? 0);
        this.LUM?.SetUiActive(e)
    }
    GUM()
    {
        return ConfigManager_1.ConfigManager.SpecialItemConfig?.GetConfig(this.ETt)?.PreviewModelId ?? 0
    }
    BUM()
    {
        return ConfigManager_1.ConfigManager.SpecialItemConfig?.GetConfig(this.ETt)?.PreviewMontage ?? ""
    }
    OnTick(e)
    {
        this.TUM && (this.RUM += e; this.RUM < SECTION_CHECK_INTERVAL || (this.RUM = 0, null != (e = SpecialItemSummonUiModelUtil_1.SpecialItemSummonUiModelUtil.GetCurrentDisplaySection()?.toString()) && e.startsWith(LOOP_SECTION) && (this.TUM = !1; this.DUM(!0))))
    }
    DUM(e)
    {
        this.PUM?.SetEnableClick(e);
        this.PUM?.SetLocalTextNew(e ? EFFECT_PREVIEW_ENABLE_TEXT_KEY : EFFECT_PREVIEW_DISABLE_TEXT_KEY)
    }
}
exports.SpecialItemSummonShowView = SpecialItemSummonShowView;
//# sourceMappingURL=SpecialItemSummonShowView.js.map
