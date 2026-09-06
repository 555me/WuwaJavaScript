"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoMainViewModel = exports.DEFAULT_SELECT_ID = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
exports.DEFAULT_SELECT_ID = 1;
class PhotoMainViewModel
{
    constructor()
    {
        this.$1y = 0;
        this.OnModeChanged = new Set;
        this.OnRequestPlaySwitchModeAnim = void 0;
        this.zeM = 1;
        this.OnTabChanged = new Set;
        this.QlM = 0;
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
        this.JeM = 1;
        this.OnStickerSelectedChanged = new Set;
        this.OnStickerRemoved = new Set;
        this.ZeM = !1;
        this.OnPauseActionChanged = new Set;
        this.etM = PhotoMainViewModel.DEFAULT_FRAME_ID;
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
        return this.$1y
    }
    async PlaySwitchModeAnimAsync(t)
    {
        return this.OnRequestPlaySwitchModeAnim?.(t) ?? Promise.resolve()
    }
    SetMode(t)
    {
        if (this.$1y !== t)
        {
            this.$1y = t;
            this.SetPauseAction(!1);
            for (const e of this.OnModeChanged) e(t)
        }
    }
    get CurrentTabId()
    {
        return this.zeM
    }
    SetTabId(t)
    {
        if (this.zeM !== t)
        {
            this.zeM = t;
            for (const e of this.OnTabChanged) e(t)
        }
    }
    get LastTabId()
    {
        return this.QlM
    }
    SetLastTabId(t)
    {
        this.QlM = t
    }
    get CurrentStickerId()
    {
        return this.JeM
    }
    SetStickerId(t)
    {
        this.JeM = t
    }
    get IsPauseAction()
    {
        return this.ZeM
    }
    SetPauseAction(t)
    {
        if (this.ZeM !== t)
        {
            this.ZeM = t, ControllerHolder_1.ControllerHolder.PhotographController.SetPauseActionBuff(t);
            for (const e of this.OnPauseActionChanged) e(t)
        }
    }
    get CurrentFrameId()
    {
        return this.etM
    }
    SetFrameId(t)
    {
        if (this.etM !== t)
        {
            this.etM = t;
            for (const e of this.OnFrameSelected) e(t)
        }
    }
    ResetFrameId()
    {
        this.etM = PhotoMainViewModel.DEFAULT_FRAME_ID
    }
}(exports.PhotoMainViewModel = PhotoMainViewModel).DEFAULT_FRAME_ID = 1;
//# sourceMappingURL=PhotoMainViewModel.js.map
