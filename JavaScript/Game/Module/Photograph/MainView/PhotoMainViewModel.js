"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoMainViewModel = exports.DEFAULT_SELECT_ID = void 0;
exports.DEFAULT_SELECT_ID = 1;
class PhotoMainViewModel
{
    constructor()
    {
        this.$uy = 0;
        this.OnModeChanged = new Set;
        this.OnRequestPlaySwitchModeAnim = void 0;
        this.OnRequestWaitSwitchModeAnimEnd = void 0;
        this.vsE = !1;
        this.OnSwitchingModeChanged = new Set;
        this.wAM = 0;
        this.OnTabChanged = new Set;
        this.ANM = 0;
        this.FovInputValue = 0;
        this.MoveForwardInputValue = 0;
        this.MoveRightInputValue = 0;
        this.MoveUpInputValue = 0;
        this.OnRequestClose = new Set;
        this.OnRequestHideUi = new Set;
        this.OnFilterDetailModeChanged = new Set;
        this.OnDetailPanelClosed = new Set;
        this.OnDetailPanelOpened = new Set;
        this.OnRequestCreateSticker = new Set;
        this.OnRequestRemoveSticker = new Set;
        this.OnCameraReset = new Set;
        this.LAM = 1;
        this.OnStickerSelectedChanged = new Set;
        this.OnStickerRemoved = new Set;
        this.bAM = PhotoMainViewModel.DEFAULT_FRAME_ID;
        this.OnFrameSelected = new Set;
        this.CurrentWeatherId = 0;
        this.CurrentWindId = exports.DEFAULT_SELECT_ID;
        this.CurrentWindStrength = 0;
        this.CurrentAtmosphereId = exports.DEFAULT_SELECT_ID;
        this.CurrentAtmosphereStrength = 0;
        this.CurrentLightId = exports.DEFAULT_SELECT_ID;
        this.CurrentLightDirection = 0;
        this.CurrentExpressionId = exports.DEFAULT_SELECT_ID;
        this.CurrentSelfieMotionId = exports.DEFAULT_SELECT_ID;
        this.CurrentTemplateId = exports.DEFAULT_SELECT_ID
    }
    get CurrentMode()
    {
        return this.$uy
    }
    async PlaySwitchModeAnimAsync(t)
    {
        return this.OnRequestPlaySwitchModeAnim?.(t) ?? Promise.resolve()
    }
    async WaitSwitchModeAnimEndAsync(t)
    {
        return this.OnRequestWaitSwitchModeAnimEnd?.(t) ?? Promise.resolve()
    }
    SetMode(t)
    {
        if (this.$uy !== t)
        {
            this.$uy = t;
            for (const e of this.OnModeChanged) e(t)
        }
    }
    get IsSwitchingMode()
    {
        return this.vsE
    }
    SetSwitchingMode(t)
    {
        if (this.vsE !== t)
        {
            this.vsE = t;
            for (const e of this.OnSwitchingModeChanged) e(t)
        }
    }
    get CurrentTabId()
    {
        return this.wAM
    }
    SetTabId(t)
    {
        if (this.wAM !== t)
        {
            this.wAM = t;
            for (const e of this.OnTabChanged) e(t)
        }
    }
    get LastTabId()
    {
        return this.ANM
    }
    SetLastTabId(t)
    {
        this.ANM = t
    }
    get CurrentStickerId()
    {
        return this.LAM
    }
    SetStickerId(t)
    {
        this.LAM = t
    }
    get CurrentFrameId()
    {
        return this.bAM
    }
    SetFrameId(t)
    {
        if (this.bAM !== t)
        {
            this.bAM = t;
            for (const e of this.OnFrameSelected) e(t)
        }
    }
    ResetFrameId()
    {
        this.bAM = PhotoMainViewModel.DEFAULT_FRAME_ID
    }
}(exports.PhotoMainViewModel = PhotoMainViewModel).DEFAULT_FRAME_ID = 1;
//# sourceMappingURL=PhotoMainViewModel.js.map
