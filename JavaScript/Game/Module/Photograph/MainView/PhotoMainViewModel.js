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
        this.jVM = !1;
        this.OnSwitchingModeChanged = new Set;
        this.M0M = 0;
        this.OnTabChanged = new Set;
        this.pRM = 0;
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
        this.E0M = 1;
        this.OnStickerSelectedChanged = new Set;
        this.OnStickerRemoved = new Set;
        this.T0M = PhotoMainViewModel.DEFAULT_FRAME_ID;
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
        return this.jVM
    }
    SetSwitchingMode(t)
    {
        if (this.jVM !== t)
        {
            this.jVM = t;
            for (const e of this.OnSwitchingModeChanged) e(t)
        }
    }
    get CurrentTabId()
    {
        return this.M0M
    }
    SetTabId(t)
    {
        if (this.M0M !== t)
        {
            this.M0M = t;
            for (const e of this.OnTabChanged) e(t)
        }
    }
    get LastTabId()
    {
        return this.pRM
    }
    SetLastTabId(t)
    {
        this.pRM = t
    }
    get CurrentStickerId()
    {
        return this.E0M
    }
    SetStickerId(t)
    {
        this.E0M = t
    }
    get CurrentFrameId()
    {
        return this.T0M
    }
    SetFrameId(t)
    {
        if (this.T0M !== t)
        {
            this.T0M = t;
            for (const e of this.OnFrameSelected) e(t)
        }
    }
    ResetFrameId()
    {
        this.T0M = PhotoMainViewModel.DEFAULT_FRAME_ID
    }
}(exports.PhotoMainViewModel = PhotoMainViewModel).DEFAULT_FRAME_ID = 1;
//# sourceMappingURL=PhotoMainViewModel.js.map
