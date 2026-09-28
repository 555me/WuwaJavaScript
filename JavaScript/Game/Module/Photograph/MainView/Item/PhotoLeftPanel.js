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
        this.UZS = void 0;
        this.BZS = new Map;
        this.qIM = new Set;
        this.xZS = void 0;
        this.TlM = !1;
        this.hTM = !1;
        this.lTM = 0;
        this.n81 = t =>
        {
            if (!this.xZS)
                for (const i of this.yil.OnDetailPanelOpened) i();
            this.ruf?.GetGenericLayout()?.SelectGridProxyByKey(t.Id);
            this.yil.SetTabId(t.Id);
            this.kZS(t)
        };
        this.GZS = () =>
        {
            var t = new PhotoTabItem_1.PhotoTabItem;
            return t.OnTabClick = this.n81, t
        };
        this.E_y = t =>
        {
            this.UZS?.RefreshByMode(t);
            this.xZS?.RefreshLockState()
        };
        this.OZS = t =>
        {
            this.GetItem(0)?.SetUIActive(!t)
        };
        this.zJS = () =>
        {
            if (!(!this.xZS || this.TlM && Info_1.Info.IsInGamepad()))
            {
                this.yil.SetLastTabId(this.yil.CurrentTabId);
                this.yil.SetTabId(0);
                this.ruf?.GetGenericLayout()?.DeselectCurrentGridProxy();
                this.qZS();
                for (const t of this.yil.OnDetailPanelClosed) t()
            }
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.zJS]]
    }
    async OnBeforeStartAsync()
    {
        this.ruf = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2); this.GZS);
        var t = this.bE1();
        i = (this.UZS = new PhotoMoveCtrlPanel_1.PhotoMoveCtrlPanel; this.UZS.SetViewModel(this.yil); this.UZS.CreateThenShowByActorAsync(this.GetItem(5).GetOwner()));
        await Promise.all([t, i])
    }
    OnStart()
    {
        this.yil.OnModeChanged.add(this.E_y);
        this.yil.OnFilterDetailModeChanged.add(this.OZS);
        this.UZS?.RefreshByMode(this.yil.CurrentMode);
        this.hdM(!0)
    }
    TickCurrentDetail(t)
    {
        this.xZS?.OnTick(t);
        this._TM()
    }
    _TM()
    {
        this.lTM <= 0 || (this.lTM--, ControllerHolder_1.ControllerHolder.UiNavigationNewController.JumpNavigationGroupByTag("") && (this.lTM = 0))
    }
    TickMoveCtrl(t)
    {
        this.UZS?.TickJoystick(t)
    }
    SetStickerEditing(t)
    {
        this.hdM(!t), t ? this.TlM = !0 : TimerSystem_1.GameplayTimerSystem.Next(() =>
        {
            this.TlM = !1
        })
    }
    hdM(t)
    {
        this.GetItem(5)?.SetUIActive(t && Info_1.Info.IsMobilePlatform())
    }
    async bE1()
    {
        var t = [];
        i = ConfigManager_1.ConfigManager.PhotographConfig.GetAllPhotoTabConfig();
        i && (t.push(...i), t.sort((t, i) => t.SortId - i.SortId)), await this.ruf.RefreshByDataAsync(t)
    }
    async kZS(t)
    {
        var i = t.Type;
        e = this.BZS.get(i);
        e ? this.FZS(e) : (e = PhotographDefine_1.PhotoTabDetailPanelMap.get(i)) && !this.qIM.has(i) && (this.qIM.add(i), (e = e()).SetViewModel(this.yil); e.SetTabId(t.Id), await e.CreateThenShowByResourceIdAsync(t.DetalPanelResId; this.GetItem(4)); this.qIM.delete(i); this.BZS.set(i, e); this.yil.CurrentTabId !== t.Id ? (this.hTM = !1, e.HideDetail()) : this.FZS(e))
    }
    FZS(t)
    {
        this.xZS && this.xZS !== t && this.xZS.HideDetail(), (this.xZS = t).ShowDetail();
        this.uTM()
    }
    uTM()
    {
        this.hTM && (this.hTM = !1, ControllerHolder_1.ControllerHolder.UiNavigationNewController.JumpNavigationGroupByTag("") || (this.lTM = 30))
    }
    OnBeforeDestroy()
    {
        this.yil.OnModeChanged.delete(this.E_y);
        this.yil.OnFilterDetailModeChanged.delete(this.OZS)
    }
    qZS()
    {
        this.hTM = !1;
        this.lTM = 0;
        this.xZS?.HideDetail();
        this.xZS = void 0
    }
    OpenLastDetailPanel()
    {
        var t;
        this.xZS ? (this.hTM = !0; this.uTM()) : (t = 0 < this.yil.LastTabId ? ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTabConfigById(this.yil.LastTabId) : this.wlM()) && (this.hTM = !0; this.n81(t))
    }
    wlM()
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
