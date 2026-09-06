"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeLootElementIcon = exports.RoverlikeLootView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
ButtonItem_1 = require("../../../../../Common/Button/ButtonItem");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
LoopScrollView_1 = require("../../../../../Util/ScrollView/LoopScrollView");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
RoverlikeLootGainEntry_1 = require("../../Data/RoverlikeLootGainEntry");
RoverlikeLootCardItem_1 = require("./Item/RoverlikeLootCardItem");
RoverlikeLootItem_1 = require("./Item/RoverlikeLootItem");
class RoverlikeLootView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Caption = void 0;
        this.BtnConfirm = void 0;
        this.QQv = void 0;
        this.XQv = void 0;
        this.dby = void 0;
        this.Gsy = void 0;
        this.e5v = void 0;
        this.dxv = void 0;
        this.YQv = void 0;
        this.mxv = [];
        this.gxv = void 0;
        this.fxv = !1;
        this.Cxv = !0;
        this.pxv = new Set;
        this.A$v = !1;
        this.U$v = void 0;
        this.x$v = 0;
        this.vxv = () =>
        {
            var t = new RoverlikeLootItem_1.RoverlikeLootItem;
            return t.BindOnItemSelect(this.yxv);
            t.GetHasRedDot = this.jPy, t
        };
        this.jPy = t => !this.fxv && !0 === this.CNe?.IsLootNewUnlocked(t.ConfigId);
        this.yxv = t =>
        {
            var i, e;
            this.gxv === t || (this.fxv || !0 !== this.CNe?.IsLootNewUnlocked(t.ConfigId) || (this.CNe.MarkLootNewUnlockedRead(t.ConfigId), 0 <= (i = this.mxv.indexOf(t)) && this.dxv?.RefreshGridProxy(i)); i = void 0 === this.gxv; this.gxv = t, 0 <= (e = this.mxv.indexOf(t)) && this.dxv.SelectGridProxy(e); this.Wjt(t); this.zQv(), i) || this.PlayOrReplaySequence("Switch")
        };
        this.p5t = () =>
        {
            var t = this.gxv;
            t && this.Mxv(t) && (this.A$v ? this.B$v(t) : this.fxv ? this.Exv(t) : this.Ixv(t))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        this.YQv = new RoverlikeLootCardItem_1.RoverlikeLootCardItem;
        this.Gsy = new RoverlikeLootElementIcon, await Promise.all([this.YQv.CreateThenShowByActorAsync(this.GetItem(3).GetOwner());
this.Gsy.CreateThenShowByActorAsync(this.GetItem(7).GetOwner())])
    }
    OnStart()
    {
        this.Caption = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.QQv = this.GetItem(4);
        this.BtnConfirm = new ButtonItem_1.ButtonItem(this.QQv);
        this.XQv = this.GetItem(5);
        this.dby = this.GetItem(6);
        this.e5v = this.GetText(8);
        this.dxv = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.vxv);
        this.Txv();
        this.Caption.SetCloseCallBack(() =>
        {
            this.CloseMe()
        });
        this.BtnConfirm.SetFunction(this.p5t);
        this.fxv || this.CNe?.MarkLootUnlockRedDotRead();
        this.Rxv();
        this.zQv()
    }
    OnBeforeDestroy()
    {
        this.fxv || this.CNe?.ClearNewUnlockedLootIds()
    }
    Txv()
    {
        var t = this.OpenParam;
        i = (this.fxv = t?.IsInGame ?? !1, t?.Loots ?? []);
        e = (this.U$v = t?.OnConfirmSelect; this.A$v = !!this.U$v; this.x$v = t?.DefaultSelectedLootId ?? 0; this.pxv.clear(), t?.EquippedLootIds ?? []);
        for (const s of e) this.pxv.add(s);
        this.fxv ? this.wxv(t) : this.Lxv(t);
        this.mxv = this.bxv(i)
    }
    wxv(t)
    {
        this.Cxv = t?.EnableUse ?? !1
    }
    Lxv(t)
    {
        this.Cxv = t?.EnableUse ?? !0
    }
    bxv(t)
    {
        var i = [];
        for (const s of t)
        {
            var e = new RoverlikeLootGainEntry_1.RoverlikeLootGainEntry(s);
            e.IsEquipped = this.pxv.has(e.ConfigId), i.push(e)
        }
        return i.sort((t, i) => t.Unlock !== i.Unlock ? t.Unlock ? -1 : 1 : t.LootLv !== i.LootLv ? i.LootLv - t.LootLv : t.ConfigId - i.ConfigId), i
    }
    get CNe()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()
    }
    Rxv()
    {
        this.dxv.RefreshByData(this.mxv, !1, () =>
        {
            var t = this.Pxv();
            0 <= t && this.yxv(this.mxv[t])
        })
    }
    Pxv()
    {
        if (this.A$v && 0 < this.x$v)
        {
            var t = this.mxv.findIndex(t => t.ConfigId === this.x$v && this.Mxv(t));
            if (0 <= t) return t
        }
        var t = this.mxv.findIndex(t => t.Unlock && this.pxv.has(t.ConfigId));
        return 0 <= t || 0 <= (t = this.mxv.findIndex(t => this.Mxv(t))) ? t : 0 < this.mxv.length ? 0 : -1
    }
    Mxv(t)
    {
        return t.Unlock && !this.pxv.has(t.ConfigId)
    }
    Wjt(t)
    {
        this.YQv?.Refresh(t);
        this.mby(t)
    }
    mby(t)
    {
        var t = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetLootConfig(t.ConfigId);
        i = t?.ApplyRoleType ?? 0;
        0 !== i ? (this.dby?.SetUIActive(!0); i = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetRoleTypeConfig(i); this.Gsy?.Refresh(i?.ElementIcon ?? ""), LguiUtil_1.LguiUtil.SetLocalTextNew(this.e5v, t?.ApplyRoleTypeLockDesc ?? "")) : this.dby?.SetUIActive(!1)
    }
    zQv()
    {
        var t = this.gxv;
        i = !!t && t.Unlock && this.pxv.has(t.ConfigId);
        t = !!t && !i;
        this.XQv?.SetUIActive(i);
        this.QQv?.SetUIActive(t), t && this.BtnConfirm.SetEnableClick(this.Oye())
    }
    Oye()
    {
        return !(!this.gxv || !this.Mxv(this.gxv)) && (!!this.A$v || this.Cxv)
    }
    B$v(t)
    {
        this.U$v?.(t.ConfigId, t.LootLv);
        this.CloseMe()
    }
    Exv(t)
    {
        this.Cxv && ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueLootChangeRequest(t.ConfigId; t =>
        {
            t && (this.Cxv = !1);
            this.CloseMe()
        })
    }
    Ixv(t)
    {}
}
exports.RoverlikeLootView = RoverlikeLootView;
class RoverlikeLootElementIcon extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UITexture], [2, UE.UIItem]]
    }
    Refresh(t)
    {
        var i = this.GetTexture(1);
        this.SetTextureByPath(t, i)
    }
}
exports.RoverlikeLootElementIcon = RoverlikeLootElementIcon;
//# sourceMappingURL=RoverlikeLootView.js.map
