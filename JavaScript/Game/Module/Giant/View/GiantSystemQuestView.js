"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantSystemQuestView = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotController_1 = require("../../../RedDot/RedDotController");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid");
SkipTaskManager_1 = require("../../SkipInterface/SkipTaskManager");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView");
GiantConfig_1 = require("../GiantConfig");
GiantDefine_1 = require("../GiantDefine");
GiantCollectedCoinItem_1 = require("./GiantCollectedCoinItem");
GiantDeliverBtnItem_1 = require("./GiantDeliverBtnItem");
GiantQuestGuideItem_1 = require("./GiantQuestGuideItem");
tabEcoList = [Protocol_1.Aki.Protocol.VMy.Proto_Wood, Protocol_1.Aki.Protocol.VMy.Proto_Fire, Protocol_1.Aki.Protocol.VMy.Proto_Water];
tabChildList = [1, 2, 3];
TAB_NESTED_PNL_COMPLETE = 2;
class GiantSystemQuestView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.W3y = Protocol_1.Aki.Protocol.VMy.Proto_Fire;
        this.R4y = !1;
        this.czy = 1;
        this.Qyi = void 0;
        this.H3e = void 0;
        this.dzy = void 0;
        this.ZcS = new Set;
        this.E1u = [];
        this.mzy = void 0;
        this.sfS = void 0;
        this.afS = void 0;
        this.T4y = () =>
        {
            this.bl()
        };
        this.edS = () =>
        {
            var t = new GiantQuestGuideItem_1.GiantQuestGuideItem;
            return t.OnHoverCallBack = this.idS, t
        };
        this.idS = t =>
        {
            this.odS(t)
        };
        this.gzy = t =>
        {
            var i = ModelManager_1.ModelManager.GiantModel;
            for (const e of t.GroupAccessIds) i.GetAccessState(e) !== Protocol_1.Aki.Protocol.NaS.Proto_AccessLock && i.MarkAccessRead(e);
            0 < t.SkipConfigId && SkipTaskManager_1.SkipTaskManager.RunByConfigId(t.SkipConfigId, t.AnchorItemId)
        };
        this.fzy = () =>
        {
            this.i4y(-1)
        };
        this.Czy = () =>
        {
            this.i4y(1)
        };
        this.pzy = () =>
        {
            var t;
            this.Z3y() ? ControllerHolder_1.ControllerHolder.GiantController.OpenUnlockConditionView(this.W3y) : (t = {
                MarkId: t = GiantConfig_1.GiantConfig.GetDeliveryReward(this.W3y)?.AltarMarkId ?? 0,
                MarkType: GiantConfig_1.GiantConfig.GetMarkTypeByMarkId(t)
            }, ControllerHolder_1.ControllerHolder.WorldMapController.OpenView(2, !1, t))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIExtendToggle], [2, UE.UIExtendToggle], [3, UE.UIExtendToggle], [4, UE.UILoopScrollViewComponent], [5, UE.UIExtendToggle], [6, UE.UITexture], [7, UE.UIButtonComponent], [8, UE.UIButtonComponent], [9, UE.UISprite], [10, UE.UISprite], [11, UE.UIText], [12, UE.UIText], [13, UE.UIItem], [14, UE.UIText], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIText], [18, UE.UIItem], [19, UE.UIScrollViewWithScrollbarComponent], [20, UE.UIExtendToggle], [21, UE.UIItem], [22, UE.UIScrollViewWithScrollbarComponent], [23, UE.UIItem], [24, UE.UIButtonComponent], [25, UE.UIItem], [26, UE.UISprite], [27, UE.UISprite], [28, UE.UIText], [29, UE.UIText]];
        this.BtnBindInfo = [[7;
this.fzy], [8;
this.Czy], [24;
this.pzy]]
    }
    OnBeforeCreate()
    {
        var t = this.OpenParam;
        this.W3y = t.EcoType;
        this.R4y = t.GuideOnly ?? !1
    }
    async OnBeforeStartAsync()
    {
        var t = this.GetButton(24);
        void 0 !== t && (this.sfS = new GiantDeliverBtnItem_1.GiantDeliverBtnItem, await this.sfS.Init(t))
    }
    OnStart()
    {
        var t = this.GetScrollViewWithScrollbar(19)?.GetContent()?.GetComponentByClass(UE.UILayoutBase.StaticClass());
        void 0 !== t && (this.H3e = new GenericLayout_1.GenericLayout(t, () =>
        {
            var t = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return t.ShowReceivedCallBack = () => this.hfS(), t
        }));
        this.yzy();
        this.Szy();
        this.Mzy();
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.Qyi.SetCloseCallBack(() =>
        {
            this.CloseMe()
        });
        this.ZcS.add(this.W3y);
        this.czy = this.a4y();
        this.bl();
        this.lfS()
    }
    OnBeforeDestroy()
    {
        var t = this.sfS?.GetRedDotItem();
        void 0 !== t && void 0 !== this.afS && RedDotController_1.RedDotController.UnBindGivenUi("GiantDeliverable", t; this.afS);
        this.afS = void 0;
        this.sfS = void 0
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGiantStableValueChange; this.T4y), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGiantStageCross; this.T4y), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGiantEcoStatusChange; this.T4y), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGiantAccessProgressChange; this.T4y)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGiantStableValueChange; this.T4y), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGiantStageCross; this.T4y), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGiantEcoStatusChange; this.T4y), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGiantAccessProgressChange; this.T4y);
        this.ndS()
    }
    ndS()
    {
        var t = ModelManager_1.ModelManager.GiantModel;
        i = [];
        for (const e of this.ZcS)
            for (const s of GiantConfig_1.GiantConfig.GetEcoItemAccessList(e)) t.HasNewAccess(s.Id) && i.push(s.Id);
        this.ZcS.clear(), 0 < i.length && t.MarkAccessReadBatch(i)
    }
    yzy()
    {
        var t = this.GetLoopScrollViewComponent(4);
        i = this.GetExtendToggle(5)?.GetOwner();
        void 0 !== t && void 0 !== i && (this.dzy = new LoopScrollView_1.LoopScrollView(t, i; this.edS))
    }
    odS(t)
    {
        t = this.E1u[t]?.GroupAccessIds;
        if (void 0 !== t)
        {
            var i = ModelManager_1.ModelManager.GiantModel;
            for (const e of t) i.GetAccessState(e) !== Protocol_1.Aki.Protocol.NaS.Proto_AccessLock && i.MarkAccessRead(e)
        }
    }
    Szy()
    {
        var t = this.GetScrollViewWithScrollbar(22)?.GetContent()?.GetComponentByClass(UE.UILayoutBase.StaticClass());
        i = this.GetItem(23)?.GetOwner();
        void 0 !== t && void 0 !== i && (this.mzy = new GenericLayout_1.GenericLayout(t, () => new GiantCollectedCoinItem_1.GiantCollectedCoinItem, i))
    }
    Mzy()
    {
        for (let t = 0; t < tabChildList.length; t++)
        {
            const i = tabEcoList[t];
            this.GetExtendToggle(tabChildList[t])?.OnStateChange.Add(t =>
            {
                1 === t && this.Ezy(i)
            })
        }
    }
    Ezy(t)
    {
        this.W3y !== t && (this.W3y = t; this.ZcS.add(t); this.czy = this.a4y(); this.PlayOrReplaySequence("Switch2"); this.bl(); this.dzy?.ScrollToGridIndex(0, !1); this.lfS())
    }
    lfS()
    {
        this.dzy?.GetUiAnimController()?.Play()
    }
    bl()
    {
        var t = GiantDefine_1.GiantDefine.EcoDisplayConfigs[this.W3y];
        i = ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.W3y);
        this.w4y();
        this.Izy();
        this.Kbe(t, i);
        this.l4y(t, i);
        this.Nqe(i);
        this._4y();
        this.KGt();
        this.Tzy();
        this.Rzy();
        this.wzy(i);
        this._fS()
    }
    _fS()
    {
        var t;
        i = this.sfS?.GetRedDotItem();
        void 0 !== i && (t = this.R4y ? void 0 : this.W3y; this.afS !== t) && (void 0 !== this.afS && RedDotController_1.RedDotController.UnBindGivenUi("GiantDeliverable", i; this.afS), void 0 !== t && RedDotController_1.RedDotController.BindRedDot("GiantDeliverable", i, void 0, t); this.afS = t)
    }
    w4y()
    {
        var t = !this.R4y;
        this.GetButton(24)?.RootUIComp.SetUIActive(t)
    }
    Izy()
    {
        for (let t = 0; t < tabChildList.length; t++)
        {
            var i = tabEcoList[t];
            e = this.GetExtendToggle(tabChildList[t]);
            i = (e?.SetToggleState(i === this.W3y ? 1 : 0, !1), ModelManager_1.ModelManager.GiantModel.GetEcoStatus(i) === Protocol_1.Aki.Protocol.jMy.Proto_MaxStableValue);
            this.Lzy(e)?.SetUIActive(i)
        }
    }
    Lzy(t)
    {
        t = t?.GetOwner();
        if (t?.IsValid())
        {
            t = LguiUtil_1.LguiUtil.GetComponentsRegistry(t);
            if (t?.IsValid() && !(TAB_NESTED_PNL_COMPLETE >= t.Components.Num())) return t.Components.Get(TAB_NESTED_PNL_COMPLETE)?.GetComponentByClass(UE.UIItem.StaticClass())
        }
    }
    Kbe(t, i)
    {
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t.IconSpriteNormal);
        e = (this.TrySetSpriteByPath(e; this.GetSprite(10), !1), ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t.IconSpriteActive));
        e = (this.TrySetSpriteByPath(e; this.GetSprite(9), !1), ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t.PortraitTexture));
        this.TrySetTextureByPath(e; this.GetTexture(6))
    }
    l4y(t, i)
    {
        var e = UE.Color.FromHex(t.OutlineColorHex);
        this.GetText(11)?.SetText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(t.MindsetNameKey));
        this.c4y(11, e);
        this.bzy();
        this.d4y()
    }
    bzy()
    {
        var t = GiantConfig_1.GiantConfig.GetLevelUnlock(this.W3y; this.czy);
        i = this.YsS();
        e = (i ? t?.PostUnlockDesc1 : t?.PreUnlockDesc) ?? "";
        i = (i ? t?.PostUnlockDesc2 : "") ?? "";
        t = !StringUtils_1.StringUtils.IsNothing(e);
        e = (this.GetText(14)?.SetText(e ? GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(e) : ""); this.GetSprite(26)?.SetUIActive(t), !StringUtils_1.StringUtils.IsNothing(i));
        this.GetText(17)?.SetUIActive(e);
        this.GetSprite(27)?.SetUIActive(e);
        this.GetItem(15)?.SetUIActive(e), e && this.GetText(17)?.SetText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(i));
        this.$sS()
    }
    $sS()
    {
        var t = this.czy >= this.f4y();
        i = t ? GiantConfig_1.GiantConfig.GetTextKeyTraitTitleMax() : GiantConfig_1.GiantConfig.GetTextKeyTraitTitleUpgrade();
        i = (this.GetText(28)?.SetText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(i)), t ? GiantConfig_1.GiantConfig.GetRewardTitleOfferingText(this.W3y) : GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(GiantConfig_1.GiantConfig.GetTextKeyRewardTitleUpgrade()));
        this.GetText(29)?.SetText(i)
    }
    d4y()
    {
        var t = this.YsS();
        i = this.GetText(14);
        e = this.GetText(17);
        s = this.GetSprite(26);
        r = this.GetSprite(27);
        i?.SetChangeColor(t, i.changeColor), e?.SetChangeColor(t, e.changeColor), s?.SetChangeColor(t, s.changeColor), r?.SetChangeColor(t, r.changeColor)
    }
    c4y(t, i)
    {
        this.GetText(t)?.SetFontOutlineColor(i)
    }
    Nqe(t)
    {
        var t = t === Protocol_1.Aki.Protocol.jMy.wJs;
        i = this.czy >= this.f4y();
        this.GetText(12)?.SetText(t || i ? "MAX" : "Lv." + this.czy)
    }
    YsS()
    {
        var t = this.a4y();
        return this.czy < t || t >= this.f4y()
    }
    hfS()
    {
        return this.czy < this.f4y() ? this.YsS() : ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.W3y) === Protocol_1.Aki.Protocol.jMy.Proto_MaxStableValue
    }
    KGt()
    {
        var t, i;
        void 0 !== this.H3e && (void 0 === (i = GiantConfig_1.GiantConfig.GetDeliveryReward(this.W3y)) ? this.H3e.RefreshByData([]) : (t = void 0 !== (t = i.DropIds[this.czy - 1]) ? [t] : [i.MaxLevelDropId]; i = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemListByIdList(t); this.H3e.RefreshByData(i)))
    }
    Tzy()
    {
        void 0 !== this.dzy && (this.E1u = this.Pzy(); this.dzy.RefreshByData(this.E1u))
    }
    Pzy()
    {
        const i = ModelManager_1.ModelManager.GiantModel;
        var t = i.GetEcoStatus(this.W3y) === Protocol_1.Aki.Protocol.jMy.Proto_MaxStableValue;
        e = [];
        for (const C of GiantConfig_1.GiantConfig.GetEcoItemAccessGroups(this.W3y))
        {
            var s = new Map;
            for (const E of C)
            {
                var r = i.GetAccessItemInfos(E.Id);
                if (void 0 !== r)
                    for (var [o, n] of r) s.set(o, (s.get(o) ?? 0) + n)
            }
            var a = [...s].map(([t, i]) => (
            {
                ItemId: t,
                Count: i
            }));
            h = (a.sort((t, i) => GiantConfig_1.GiantConfig.GetItemQuality(t.ItemId) - GiantConfig_1.GiantConfig.GetItemQuality(i.ItemId)), C.some(t => i.GetAccessState(t.Id) === Protocol_1.Aki.Protocol.NaS.Proto_AccessLock));
            _ = a.reduce((t, i) => t + i.Count, 0);
            h = h ? 0 : _ <= 0 ? 2 : 1;
            _ = C.find(t => i.GetAccessState(t.Id) !== Protocol_1.Aki.Protocol.NaS.Proto_AccessLock && 0 < this.UrM(t.Id));
            v = !t && C.some(t => i.HasNewAccess(t.Id));
            l = void 0 !== _ && GiantConfig_1.GiantConfig.GetAccessHasSkip(_.AccessPathId);
            d = C.reduce((t, i) => i.Id < t.Id ? i : t, C[0]);
            f = C.map(t => t.Id);
            if (e.push(
                {
                    AccessId: d.Id,
                    GroupAccessIds: f,
                    SkipConfigId: _?.AccessPathId ?? 0,
                    AnchorItemId: a[0]?.ItemId ?? 0,
                    DescText: GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(d.Desc),
                    LockedText: GiantConfig_1.GiantConfig.GetAccessUnlockHintText(d.AccessPathId),
                    State: h,
                    Items: a,
                    HasNew: v,
                    HasSkip: l,
                    OnGoto: this.gzy
                }), v && !l)
                for (const u of f) i.GetAccessState(u) !== Protocol_1.Aki.Protocol.NaS.Proto_AccessLock && i.MarkAccessReadSilently(u)
        }
        const c = t => 1 === t ? 0 : 0 === t ? 1 : 2;
        return e.sort((t, i) => c(t.State) - c(i.State)), e
    }
    UrM(t)
    {
        var i;
        t = ModelManager_1.ModelManager.GiantModel.GetAccessItemInfos(t);
        if (void 0 === t) return 0;
        let e = 0;
        for ([, i] of t) e += i;
        return e
    }
    Rzy()
    {
        if (void 0 !== this.mzy)
        {
            const i = ModelManager_1.ModelManager.InventoryModel;
            var t = GiantConfig_1.GiantConfig.GetEcoItemIds(this.W3y).sort((t, i) => GiantConfig_1.GiantConfig.GetItemQuality(i) - GiantConfig_1.GiantConfig.GetItemQuality(t)).map(t => (
            {
                ItemId: t,
                Count: i.GetItemCountByConfigId(t)
            }));
            this.mzy.RefreshByData(t)
        }
    }
    wzy(t)
    {
        t = t === Protocol_1.Aki.Protocol.jMy.Proto_MaxStableValue;
        this.GetItem(25)?.SetUIActive(t);
        this.GetItem(18)?.SetUIActive(!t);
        this.GetItem(21)?.SetUIActive(!t);
        this.GetButton(24)?.RootUIComp.SetUIActive(!this.R4y && !t)
    }
    i4y(t)
    {
        t = this.czy + t;
        t < 1 || t > this.I4y() || (this.czy = t; this.PlayOrReplaySequence("Switch"); this._4y(); this.Nqe(ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.W3y)); this.bzy(); this.d4y(); this.KGt())
    }
    I4y()
    {
        return this.f4y()
    }
    _4y()
    {
        var t = this.I4y();
        this.GetButton(7)?.RootUIComp.SetUIActive(1 < this.czy);
        this.GetButton(8)?.RootUIComp.SetUIActive(this.czy < t)
    }
    Z3y()
    {
        return ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.W3y) === Protocol_1.Aki.Protocol.jMy.Z6n
    }
    f4y()
    {
        var t = GiantConfig_1.GiantConfig.GetEcoGoals(this.W3y).length;
        return 0 < t ? t + 1 : 1
    }
    a4y()
    {
        return GiantConfig_1.GiantConfig.GetEcoLevelByValue(this.W3y, ModelManager_1.ModelManager.GiantModel.GetStableValue(this.W3y))
    }
}
exports.GiantSystemQuestView = GiantSystemQuestView;
//# sourceMappingURL=GiantSystemQuestView.js.map
