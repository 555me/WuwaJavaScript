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
        this.oCM = void 0;
        this.nCM = new Map;
        this.HVM = new Set;
        this.sCM = void 0;
        this.XTM = !1;
        this.E5M = !1;
        this.I5M = 0;
        this.n81 = t =>
        {
            if (!this.sCM)
                for (const i of this.yil.OnDetailPanelOpened) i();
            this.ruf?.GetGenericLayout()?.SelectGridProxyByKey(t.Id);
            this.yil.SetTabId(t.Id);
            this.aCM(t)
        };
        this.hCM = () =>
        {
            var t = new PhotoTabItem_1.PhotoTabItem;
            return t.OnTabClick = this.n81, t
        };
        this._dy = t =>
        {
            this.oCM?.RefreshByMode(t);
            this.sCM?.RefreshLockState()
        };
        this.lCM = t =>
        {
            this.GetItem(0)?.SetUIActive(!t)
        };
        this.MfM = () =>
        {
            if (!(!this.sCM || this.XTM && Info_1.Info.IsInGamepad()))
            {
                this.yil.SetLastTabId(this.yil.CurrentTabId);
                this.yil.SetTabId(0);
                this.ruf?.GetGenericLayout()?.DeselectCurrentGridProxy();
                this._CM();
                for (const t of this.yil.OnDetailPanelClosed) t()
            }
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.MfM]]
    }
    async OnBeforeStartAsync()
    {
        this.ruf = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2); this.hCM);
        var t = this.bE1();
        i = (this.oCM = new PhotoMoveCtrlPanel_1.PhotoMoveCtrlPanel; this.oCM.SetViewModel(this.yil); this.oCM.CreateThenShowByActorAsync(this.GetItem(5).GetOwner()));
        await Promise.all([t, i])
    }
    OnStart()
    {
        this.yil.OnModeChanged.add(this._dy);
        this.yil.OnFilterDetailModeChanged.add(this.lCM);
        this.oCM?.RefreshByMode(this.yil.CurrentMode);
        this.tAM(!0)
    }
    TickCurrentDetail(t)
    {
        this.sCM?.OnTick(t);
        this.T5M()
    }
    T5M()
    {
        this.I5M <= 0 || (this.I5M--, ControllerHolder_1.ControllerHolder.UiNavigationNewController.JumpNavigationGroupByTag("") && (this.I5M = 0))
    }
    TickMoveCtrl(t)
    {
        this.oCM?.TickJoystick(t)
    }
    SetStickerEditing(t)
    {
        this.tAM(!t), t ? this.XTM = !0 : TimerSystem_1.GameplayTimerSystem.Next(() =>
        {
            this.XTM = !1
        })
    }
    tAM(t)
    {
        this.GetItem(5)?.SetUIActive(t && Info_1.Info.IsMobilePlatform())
    }
    async bE1()
    {
        var t = [];
        i = ConfigManager_1.ConfigManager.PhotographConfig.GetAllPhotoTabConfig();
        i && (t.push(...i), t.sort((t, i) => t.SortId - i.SortId)), await this.ruf.RefreshByDataAsync(t)
    }
    async aCM(t)
    {
        var i = t.Type;
        e = this.nCM.get(i);
        e ? this.uCM(e) : (e = PhotographDefine_1.PhotoTabDetailPanelMap.get(i)) && !this.HVM.has(i) && (this.HVM.add(i), (e = e()).SetViewModel(this.yil); e.SetTabId(t.Id), await e.CreateThenShowByResourceIdAsync(t.DetalPanelResId; this.GetItem(4)); this.HVM.delete(i); this.nCM.set(i, e); this.yil.CurrentTabId !== t.Id ? (this.E5M = !1, e.HideDetail()) : this.uCM(e))
    }
    uCM(t)
    {
        this.sCM && this.sCM !== t && this.sCM.HideDetail(), (this.sCM = t).ShowDetail();
        this.R5M()
    }
    R5M()
    {
        this.E5M && (this.E5M = !1, ControllerHolder_1.ControllerHolder.UiNavigationNewController.JumpNavigationGroupByTag("") || (this.I5M = 30))
    }
    OnBeforeDestroy()
    {
        this.yil.OnModeChanged.delete(this._dy);
        this.yil.OnFilterDetailModeChanged.delete(this.lCM)
    }
    _CM()
    {
        this.E5M = !1;
        this.I5M = 0;
        this.sCM?.HideDetail();
        this.sCM = void 0
    }
    OpenLastDetailPanel()
    {
        var t;
        this.sCM ? (this.E5M = !0; this.R5M()) : (t = 0 < this.yil.LastTabId ? ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTabConfigById(this.yil.LastTabId) : this.YTM()) && (this.E5M = !0; this.n81(t))
    }
    YTM()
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
