"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoFilterPointItem = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../../Core/Audio/AudioSystem");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
InputDistributeController_1 = require("../../../../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../../../../Ui/InputDistribute/InputMappingsDefine");
LguiEventSystemManager_1 = require("../../../../../Ui/LguiEventSystem/LguiEventSystemManager");
FilterSettingController_1 = require("../../../../Menu/FilterSettingController");
MenuDefine_1 = require("../../../../Menu/MenuDefine");
FilterSettingViewModel_1 = require("../../../../Menu/SubViews/FilterSetting/FilterSettingViewModel");
LguiUtil_1 = require("../../../../Util/LguiUtil");
class PhotoFilterPointItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.yil = void 0;
        this.WTM = !1;
        this.vWi = (t, e) =>
        {
            this.KTM() && this.yil?.OnInputUiMoveForward?.(t, e)
        };
        this.MWi = (t, e) =>
        {
            this.KTM() && this.yil?.OnInputUiMoveRight?.(t, e)
        };
        this.jtu = () =>
        {
            this.yil?.OnResetPointClick?.();
            this.RefreshResetBtn()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UITexture], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIButtonComponent], [8, UE.UIText]];
        this.BtnBindInfo = [[7;
this.jtu]]
    }
    SetViewModel(t)
    {
        this.yil = t
    }
    OnStart()
    {
        this.yil && (this.yil.UpLeftPos = this.GetItem(2)?.K2_GetComponentLocation(); this.yil.UpRightPos = this.GetItem(3)?.K2_GetComponentLocation(); this.yil.DownLeftPos = this.GetItem(4)?.K2_GetComponentLocation());
        this.GetTexture(0)?.SetRaycastTarget(!0);
        this.RefreshResetBtn();
        this.wuy()
    }
    wuy()
    {
        InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.vWi), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.MWi)
    }
    OnPointTick(t)
    {
        var e = this.yil;
        if (e)
        {
            if (e.OnPadChangeStop?.(), LguiEventSystemManager_1.LguiEventSystemManager.GetNowHitComponentName() === MenuDefine_1.TARGET_HIT_ITEM_FOR_FILTER)
            {
                var i = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0);
                if (i) switch (i.eventType)
                {
                    case 5:
                    case 6:
                    case 3:
                        var r = i.GetWorldPointInPlane();
                        e.HorizontalReal = r.X;
                        e.VerticalReal = r.Z, e.OnPadChanged?.()
                }
            }
            e.IsDirty && ((e.IsPropertyDirty(FilterSettingViewModel_1.FilterSettingViewModel.Flags.HorizontalNormalized) || e.IsPropertyDirty(FilterSettingViewModel_1.FilterSettingViewModel.Flags.VerticalNormalized)) && (this.GetTexture(1)?.SetUIWorldLocation(new UE.Vector(MathUtils_1.MathUtils.Lerp(e.UpLeftPos?.X ?? 0, e.UpRightPos?.X ?? 0, e.HorizontalNormalized), 0, MathUtils_1.MathUtils.Lerp(e.DownLeftPos?.Z ?? 0, e.UpLeftPos?.Z ?? 0, e.VerticalNormalized))), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(6), e.CoordinateTextId, e.HorizontalString, e.VerticalString); this.RefreshResetBtn()), e.IsPropertyDirty(FilterSettingViewModel_1.FilterSettingViewModel.Flags.IsHideByPad) && !e.IsHideByPad && AudioSystem_1.AudioSystem.PostEvent("play_ui_ia_com_click_small"), e.IsPropertyDirty(FilterSettingViewModel_1.FilterSettingViewModel.Flags.FilterPadTexturePath) && this.TrySetTextureByPath(e.FilterPadTexturePath; this.GetTexture(0)), e.IsPropertyDirty(FilterSettingViewModel_1.FilterSettingViewModel.Flags.FilterNameTextId) && this.RefreshTitle(), e.CleanDirty())
        }
    }
    OnBeforeDestroy()
    {
        this.QTM()
    }
    QTM()
    {
        InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.vWi), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.MWi)
    }
    KTM()
    {
        return !!this.WTM && "GroupFilter" === ControllerHolder_1.ControllerHolder.UiNavigationNewController.GetCurrentNavigationFocusListener()?.GetNavigationGroup()?.GroupName
    }
    SetPointSubTabActive(t)
    {
        this.WTM = t
    }
    RefreshTitle()
    {
        this.yil?.FilterNameTextId && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8); this.yil.FilterNameTextId)
    }
    RefreshResetBtn()
    {
        this.GetButton(7)?.SetSelfInteractive(FilterSettingController_1.FilterSettingController.IsFilterPointChanged())
    }
}
exports.PhotoFilterPointItem = PhotoFilterPointItem;
//# sourceMappingURL=PhotoFilterPointItem.js.map
