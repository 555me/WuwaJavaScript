"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoDetailPanelBase = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class PhotoDetailPanelBase extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.bD = 0;
        this.Afy = 0;
        this.ViewModel = void 0;
        this.$pt = void 0
    }
    get TabLockPanelIndex()
    {
        return -1
    }
    get SubTabLockPanelIndex()
    {
        return -1
    }
    get SubTabSwitchSequenceName()
    {
        return "Switch1"
    }
    get IsCurrentTabBanned()
    {
        return ConfigManager_1.ConfigManager.PhotographConfig.IsTabBanned(this.ViewModel.CurrentMode; this.bD)
    }
    get IsCurrentSubTabBanned()
    {
        return !this.IsCurrentTabBanned && ConfigManager_1.ConfigManager.PhotographConfig.IsSubTabBanned(this.ViewModel.CurrentMode; this.Afy)
    }
    SetViewModel(e)
    {
        this.ViewModel = e
    }
    SetTabId(e)
    {
        this.bD = e
    }
    ShowDetail()
    {
        this.SetUiActive(!0);
        this.PlaySwitchAnim();
        this.RefreshLockState();
        this.RefreshDetail()
    }
    RefreshLockState()
    {
        var e = this.ViewModel.CurrentMode;
        t = ConfigManager_1.ConfigManager.PhotographConfig.IsTabBanned(e; this.bD);
        e = !t && ConfigManager_1.ConfigManager.PhotographConfig.IsSubTabBanned(e; this.Afy);
        this.qfM(this.TabLockPanelIndex, t);
        this.qfM(this.SubTabLockPanelIndex, e);
        this.RefreshContentVisible()
    }
    RefreshContentVisible()
    {}
    SetSubTabId(e; t = !1)
    {
        this.Afy = e, t && this.PlaySequence(this.SubTabSwitchSequenceName);
        this.RefreshLockState()
    }
    qfM(e, t)
    {
        e < 0 || this.GetItem(e)?.SetUIActive(t)
    }
    RefreshDetail()
    {}
    OnTick(e)
    {}
    HideDetail()
    {
        this.SetUiActive(!1)
    }
    PlaySwitchAnim()
    {
        this.PlaySequence("Switch")
    }
    PlaySequence(e)
    {
        this.$pt ??= new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem());
        this.$pt.StopCurrentSequence(!1, !0);
        this.$pt.PlayLevelSequenceByName(e)
    }
    OnBeforeDestroy()
    {
        this.$pt?.Clear();
        this.$pt = void 0
    }
}
exports.PhotoDetailPanelBase = PhotoDetailPanelBase;
//# sourceMappingURL=PhotoDetailPanelBase.js.map
