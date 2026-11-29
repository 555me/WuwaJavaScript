"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoLeftPanel = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
PhotographDefine_1 = require("../../PhotographDefine");
PhotoMoveCtrlPanel_1 = require("./PhotoMoveCtrlPanel");
PhotoTabItem_1 = require("./PhotoTabItem");
class PhotoLeftPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.yil = void 0;
        this.ruf = void 0;
        this._DM = void 0;
        this.uDM = new Map;
        this.psE = new Set;
        this.cDM = void 0;
        this.lNM = !1;
        this.yaE = !1;
        this.SaE = 0;
        this.n81 = t =>
        {
            if (!this.cDM)
                for (const i of this.yil.OnDetailPanelOpened) i();
            this.ruf?.GetGenericLayout()?.SelectGridProxyByKey(t.Id);
            this.yil.SetTabId(t.Id);
            this.dDM(t)
        };
        this.mDM = () =>
        {
            var t = new PhotoTabItem_1.PhotoTabItem;
            return t.OnTabClick = this.n81, t
        };
        this._dy = t =>
        {
            this._DM?.RefreshByMode(t);
            this.cDM?.RefreshLockState()
        };
        this.gDM = t =>
        {
            this.GetItem(0)?.SetUIActive(!t)
        };
        this.LbM = () =>
        {
            if (!(!this.cDM || this.lNM && Info_1.Info.IsInGamepad()))
            {
                this.yil.SetLastTabId(this.yil.CurrentTabId);
                this.yil.SetTabId(0);
                this.ruf?.GetGenericLayout()?.DeselectCurrentGridProxy();
                this.fDM();
                for (const t of this.yil.OnDetailPanelClosed) t()
            }
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.LbM]]
    }
    async OnBeforeStartAsync()
    {
        this.ruf = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2); this.mDM);
        var t = this.bE1();
        i = (this._DM = new PhotoMoveCtrlPanel_1.PhotoMoveCtrlPanel; this._DM.SetViewModel(this.yil); this._DM.CreateThenShowByActorAsync(this.GetItem(5).GetOwner()));
        await Promise.all([t, i])
    }
    OnStart()
    {
        this.yil.OnModeChanged.add(this._dy);
        this.yil.OnFilterDetailModeChanged.add(this.gDM);
        this._DM?.RefreshByMode(this.yil.CurrentMode);
        this.k7M(!0)
    }
    TickCurrentDetail(t)
    {
        this.cDM?.OnTick(t);
        this.MaE()
    }
    MaE()
    {
        this.SaE <= 0 || (this.SaE--, ControllerHolder_1.ControllerHolder.UiNavigationNewController.JumpNavigationGroupByTag("") && (this.SaE = 0))
    }
    TickMoveCtrl(t)
    {
        this._DM?.TickJoystick(t)
    }
    SetStickerEditing(t)
    {
        this.k7M(!t), t ? this.lNM = !0 : TimerSystem_1.GameplayTimerSystem.Next(() =>
        {
            this.lNM = !1
        })
    }
    k7M(t)
    {
        this.GetItem(5)?.SetUIActive(t && Info_1.Info.IsInTouch())
    }
    async bE1()
    {
        var t = [];
        i = ConfigManager_1.ConfigManager.PhotographConfig.GetAllPhotoTabConfig();
        i && (t.push(...i), t.sort((t, i) => t.SortId - i.SortId)), await this.ruf.RefreshByDataAsync(t)
    }
    async dDM(t)
    {
        var i = t.Type;
        e = this.uDM.get(i);
        e ? this.CDM(e) : (e = PhotographDefine_1.PhotoTabDetailPanelMap.get(i)) && !this.psE.has(i) && (this.psE.add(i), (e = e()).SetViewModel(this.yil); e.SetTabId(t.Id), await e.CreateThenShowByResourceIdAsync(t.DetalPanelResId; this.GetItem(4)); this.psE.delete(i); this.uDM.set(i, e); this.yil.CurrentTabId !== t.Id ? (this.yaE = !1, e.HideDetail()) : this.CDM(e))
    }
    CDM(t)
    {
        this.cDM && this.cDM !== t && this.cDM.HideDetail(), (this.cDM = t).ShowDetail();
        this.EaE()
    }
    EaE()
    {
        this.yaE && (this.yaE = !1, ControllerHolder_1.ControllerHolder.UiNavigationNewController.JumpNavigationGroupByTag("") || (this.SaE = 30))
    }
    OnBeforeDestroy()
    {
        this.yil.OnModeChanged.delete(this._dy);
        this.yil.OnFilterDetailModeChanged.delete(this.gDM)
    }
    fDM()
    {
        this.yaE = !1;
        this.SaE = 0;
        this.cDM?.HideDetail();
        this.cDM = void 0
    }
    OpenLastDetailPanel()
    {
        var t;
        this.cDM ? (this.yaE = !0; this.EaE()) : (t = 0 < this.yil.LastTabId ? ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTabConfigById(this.yil.LastTabId) : this._NM()) && (this.yaE = !0; this.n81(t))
    }
    _NM()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetAllPhotoTabConfig();
        if (t && 0 !== t.length) return (t = [...t]).sort((t, i) => t.SortId - i.SortId), t[0]
    }
    SetViewModel(t)
    {
        this.yil = t
    }
}
exports.PhotoLeftPanel = PhotoLeftPanel;
//# sourceMappingURL=PhotoLeftPanel.js.map
