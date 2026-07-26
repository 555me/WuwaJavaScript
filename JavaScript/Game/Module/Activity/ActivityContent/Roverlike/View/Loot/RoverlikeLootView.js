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
        this.DNv = void 0;
        this.xNv = void 0;
        this.vry = void 0;
        this.DHv = void 0;
        this.sxv = void 0;
        this.RLv = void 0;
        this.BNv = void 0;
        this.LLv = [];
        this.wLv = void 0;
        this.bLv = !1;
        this.PLv = !0;
        this.ALv = new Set;
        this.Vqv = !1;
        this.Hqv = void 0;
        this.jqv = 0;
        this.yry = !1;
        this.ULv = () =>
        {
            var t = new RoverlikeLootItem_1.RoverlikeLootItem;
            return t.BindOnItemSelect(this.DLv);
            t.GetHasRedDot = this.Sry, t
        };
        this.Sry = t => !this.bLv && !0 === this.CNe?.IsLootNewUnlocked(t.ConfigId);
        this.DLv = t =>
        {
            var i, e;
            this.wLv === t || (this.bLv || this.yry || !0 !== this.CNe?.IsLootNewUnlocked(t.ConfigId) || (this.CNe.MarkLootNewUnlockedRead(t.ConfigId), 0 <= (i = this.LLv.indexOf(t)) && this.RLv?.RefreshGridProxy(i)); i = void 0 === this.wLv; this.wLv = t, 0 <= (e = this.LLv.indexOf(t)) && this.RLv.SelectGridProxy(e); this.Wjt(t); this.kNv(), i) || this.PlayOrReplaySequence("Switch")
        };
        this.p5t = () =>
        {
            var t = this.wLv;
            t && this.BLv(t) && (this.Vqv ? this.$qv(t) : this.bLv ? this.kLv(t) : this.GLv(t))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        this.BNv = new RoverlikeLootCardItem_1.RoverlikeLootCardItem;
        this.DHv = new RoverlikeLootElementIcon, await Promise.all([this.BNv.CreateThenShowByActorAsync(this.GetItem(3).GetOwner());
this.DHv.CreateThenShowByActorAsync(this.GetItem(7).GetOwner())])
    }
    OnStart()
    {
        this.Caption = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.DNv = this.GetItem(4);
        this.BtnConfirm = new ButtonItem_1.ButtonItem(this.DNv);
        this.xNv = this.GetItem(5);
        this.vry = this.GetItem(6);
        this.sxv = this.GetText(8);
        this.RLv = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.ULv);
        this.qLv();
        this.Caption.SetCloseCallBack(() =>
        {
            this.CloseMe()
        });
        this.BtnConfirm.SetFunction(this.p5t);
        this.bLv || this.CNe?.MarkLootUnlockRedDotRead();
        this.OLv();
        this.kNv()
    }
    OnBeforeDestroy()
    {
        this.bLv || this.CNe?.ClearNewUnlockedLootIds()
    }
    qLv()
    {
        var t = this.OpenParam;
        i = (this.bLv = t?.IsInGame ?? !1, t?.Loots ?? []);
        e = (this.Hqv = t?.OnConfirmSelect; this.Vqv = !!this.Hqv; this.jqv = t?.DefaultSelectedLootId ?? 0; this.ALv.clear(), t?.EquippedLootIds ?? []);
        for (const s of e) this.ALv.add(s);
        this.bLv ? this.FLv(t) : this.NLv(t);
        this.LLv = this.VLv(i)
    }
    FLv(t)
    {
        this.PLv = t?.EnableUse ?? !1
    }
    NLv(t)
    {
        this.PLv = t?.EnableUse ?? !0
    }
    VLv(t)
    {
        var i = [];
        for (const s of t)
        {
            var e = new RoverlikeLootGainEntry_1.RoverlikeLootGainEntry(s);
            e.IsEquipped = this.ALv.has(e.ConfigId), i.push(e)
        }
        return i.sort((t, i) => t.Unlock !== i.Unlock ? t.Unlock ? -1 : 1 : t.LootLv !== i.LootLv ? i.LootLv - t.LootLv : t.ConfigId - i.ConfigId), i
    }
    get CNe()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()
    }
    OLv()
    {
        this.RLv.RefreshByData(this.LLv, !1, () =>
        {
            var t = this.HLv();
            0 <= t && (this.yry = !0; this.DLv(this.LLv[t]); this.yry = !1)
        })
    }
    HLv()
    {
        if (this.Vqv && 0 < this.jqv)
        {
            var t = this.LLv.findIndex(t => t.ConfigId === this.jqv && this.BLv(t));
            if (0 <= t) return t
        }
        var t = this.LLv.findIndex(t => t.Unlock && this.ALv.has(t.ConfigId));
        return 0 <= t || 0 <= (t = this.LLv.findIndex(t => this.BLv(t))) ? t : 0 < this.LLv.length ? 0 : -1
    }
    BLv(t)
    {
        return t.Unlock && !this.ALv.has(t.ConfigId)
    }
    Wjt(t)
    {
        this.BNv?.Refresh(t);
        this.Mry(t)
    }
    Mry(t)
    {
        var t = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetLootConfig(t.ConfigId);
        i = t?.ApplyRoleType ?? 0;
        0 !== i ? (this.vry?.SetUIActive(!0); i = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetRoleTypeConfig(i); this.DHv?.Refresh(i?.ElementIcon ?? ""), LguiUtil_1.LguiUtil.SetLocalTextNew(this.sxv, t?.ApplyRoleTypeLockDesc ?? "")) : this.vry?.SetUIActive(!1)
    }
    kNv()
    {
        var t = this.wLv;
        i = !!t && t.Unlock && this.ALv.has(t.ConfigId);
        t = !!t && !i;
        this.xNv?.SetUIActive(i);
        this.DNv?.SetUIActive(t), t && this.BtnConfirm.SetEnableClick(this.Oye())
    }
    Oye()
    {
        return !(!this.wLv || !this.BLv(this.wLv)) && (!!this.Vqv || this.PLv)
    }
    $qv(t)
    {
        this.Hqv?.(t.ConfigId, t.LootLv);
        this.CloseMe()
    }
    kLv(t)
    {
        this.PLv && ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueLootChangeRequest(t.ConfigId; t =>
        {
            t && (this.PLv = !1);
            this.CloseMe()
        })
    }
    GLv(t)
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
