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
tabEcoList = [Protocol_1.Aki.Protocol.Eby.Proto_Wood, Protocol_1.Aki.Protocol.Eby.Proto_Fire, Protocol_1.Aki.Protocol.Eby.Proto_Water];
tabChildList = [1, 2, 3];
TAB_NESTED_PNL_COMPLETE = 2;
class GiantSystemQuestView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.r$y = Protocol_1.Aki.Protocol.Eby.Proto_Fire;
        this.G$y = !1;
        this.o_S = 1;
        this.Qyi = void 0;
        this.H3e = void 0;
        this.n_S = void 0;
        this.oDS = new Set;
        this.E1u = [];
        this.s_S = void 0;
        this.RxS = void 0;
        this.LxS = void 0;
        this.k$y = () =>
        {
            this.bl()
        };
        this.nDS = () =>
        {
            var t = new GiantQuestGuideItem_1.GiantQuestGuideItem;
            return t.OnHoverCallBack = this.aDS, t
        };
        this.aDS = t =>
        {
            this.lDS(t)
        };
        this.a_S = t =>
        {
            var i = ModelManager_1.ModelManager.GiantModel;
            for (const e of t.GroupAccessIds) i.GetAccessState(e) !== Protocol_1.Aki.Protocol.EMS.Proto_AccessLock && i.MarkAccessRead(e);
            0 < t.SkipConfigId && SkipTaskManager_1.SkipTaskManager.RunByConfigId(t.SkipConfigId, t.AnchorItemId)
        };
        this.h_S = () =>
        {
            this.d$y(-1)
        };
        this.l_S = () =>
        {
            this.d$y(1)
        };
        this.__S = () =>
        {
            var t;
            this._$y() ? ControllerHolder_1.ControllerHolder.GiantController.OpenUnlockConditionView(this.r$y) : (t = {
                MarkId: t = GiantConfig_1.GiantConfig.GetDeliveryReward(this.r$y)?.AltarMarkId ?? 0,
                MarkType: GiantConfig_1.GiantConfig.GetMarkTypeByMarkId(t)
            }, ControllerHolder_1.ControllerHolder.WorldMapController.OpenView(2, !1, t))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIExtendToggle], [2, UE.UIExtendToggle], [3, UE.UIExtendToggle], [4, UE.UILoopScrollViewComponent], [5, UE.UIExtendToggle], [6, UE.UITexture], [7, UE.UIButtonComponent], [8, UE.UIButtonComponent], [9, UE.UISprite], [10, UE.UISprite], [11, UE.UIText], [12, UE.UIText], [13, UE.UIItem], [14, UE.UIText], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIText], [18, UE.UIItem], [19, UE.UIScrollViewWithScrollbarComponent], [20, UE.UIExtendToggle], [21, UE.UIItem], [22, UE.UIScrollViewWithScrollbarComponent], [23, UE.UIItem], [24, UE.UIButtonComponent], [25, UE.UIItem], [26, UE.UISprite], [27, UE.UISprite], [28, UE.UIText], [29, UE.UIText]];
        this.BtnBindInfo = [[7;
this.h_S], [8;
this.l_S], [24;
this.__S]]
    }
    OnBeforeCreate()
    {
        var t = this.OpenParam;
        this.r$y = t.EcoType;
        this.G$y = t.GuideOnly ?? !1
    }
    async OnBeforeStartAsync()
    {
        var t = this.GetButton(24);
        void 0 !== t && (this.RxS = new GiantDeliverBtnItem_1.GiantDeliverBtnItem, await this.RxS.Init(t))
    }
    OnStart()
    {
        var t = this.GetScrollViewWithScrollbar(19)?.GetContent()?.GetComponentByClass(UE.UILayoutBase.StaticClass());
        void 0 !== t && (this.H3e = new GenericLayout_1.GenericLayout(t, () =>
        {
            var t = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return t.ShowReceivedCallBack = () => this.wxS(), t
        }));
        this.c_S();
        this.d_S();
        this.m_S();
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.Qyi.SetCloseCallBack(() =>
        {
            this.CloseMe()
        });
        this.oDS.add(this.r$y);
        this.o_S = this.p$y();
        this.bl();
        this.bxS()
    }
    OnBeforeDestroy()
    {
        var t = this.RxS?.GetRedDotItem();
        void 0 !== t && void 0 !== this.LxS && RedDotController_1.RedDotController.UnBindGivenUi("GiantDeliverable", t; this.LxS);
        this.LxS = void 0;
        this.RxS = void 0
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGiantStableValueChange; this.k$y), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGiantStageCross; this.k$y), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGiantEcoStatusChange; this.k$y), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGiantAccessProgressChange; this.k$y)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGiantStableValueChange; this.k$y), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGiantStageCross; this.k$y), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGiantEcoStatusChange; this.k$y), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGiantAccessProgressChange; this.k$y);
        this._DS()
    }
    _DS()
    {
        if (0 !== this.oDS.size)
        {
            var t = ModelManager_1.ModelManager.GiantModel;
            i = [];
            for (const e of this.oDS)
                for (const s of GiantConfig_1.GiantConfig.GetEcoItemAccessList(e)) t.HasNewAccess(s.Id) && i.push(s.Id);
            this.oDS.clear(), t.MarkAccessReadBatch(i)
        }
    }
    c_S()
    {
        var t = this.GetLoopScrollViewComponent(4);
        i = this.GetExtendToggle(5)?.GetOwner();
        void 0 !== t && void 0 !== i && (this.n_S = new LoopScrollView_1.LoopScrollView(t, i; this.nDS))
    }
    lDS(t)
    {
        t = this.E1u[t]?.GroupAccessIds;
        if (void 0 !== t)
        {
            var i = ModelManager_1.ModelManager.GiantModel;
            for (const e of t) i.GetAccessState(e) !== Protocol_1.Aki.Protocol.EMS.Proto_AccessLock && i.MarkAccessRead(e)
        }
    }
    d_S()
    {
        var t = this.GetScrollViewWithScrollbar(22)?.GetContent()?.GetComponentByClass(UE.UILayoutBase.StaticClass());
        i = this.GetItem(23)?.GetOwner();
        void 0 !== t && void 0 !== i && (this.s_S = new GenericLayout_1.GenericLayout(t, () => new GiantCollectedCoinItem_1.GiantCollectedCoinItem, i))
    }
    m_S()
    {
        for (let t = 0; t < tabChildList.length; t++)
        {
            const i = tabEcoList[t];
            this.GetExtendToggle(tabChildList[t])?.OnStateChange.Add(t =>
            {
                1 === t && this.g_S(i)
            })
        }
    }
    g_S(t)
    {
        this.r$y !== t && (this.r$y = t; this.oDS.add(t); this.o_S = this.p$y(); this.PlayOrReplaySequence("Switch2"); this.bl(); this.n_S?.ScrollToGridIndex(0, !1); this.bxS())
    }
    bxS()
    {
        this.n_S?.GetUiAnimController()?.Play()
    }
    bl()
    {
        var t = GiantDefine_1.GiantDefine.EcoDisplayConfigs[this.r$y];
        i = ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.r$y);
        this.q$y();
        this.f_S();
        this.Kbe(t, i);
        this.y$y(t, i);
        this.Nqe();
        this.S$y();
        this.KGt();
        this.C_S();
        this.p_S();
        this.v_S(i);
        this.PxS()
    }
    PxS()
    {
        var t;
        i = this.RxS?.GetRedDotItem();
        void 0 !== i && (t = this.G$y ? void 0 : this.r$y; this.LxS !== t) && (void 0 !== this.LxS && RedDotController_1.RedDotController.UnBindGivenUi("GiantDeliverable", i; this.LxS), void 0 !== t && RedDotController_1.RedDotController.BindRedDot("GiantDeliverable", i, void 0, t); this.LxS = t)
    }
    q$y()
    {
        var t = !this.G$y;
        this.GetButton(24)?.RootUIComp.SetUIActive(t)
    }
    f_S()
    {
        for (let t = 0; t < tabChildList.length; t++)
        {
            var i = tabEcoList[t];
            e = this.GetExtendToggle(tabChildList[t]);
            i = (e?.SetToggleState(i === this.r$y ? 1 : 0, !1), ModelManager_1.ModelManager.GiantModel.GetEcoStatus(i) === Protocol_1.Aki.Protocol.Tby.Proto_MaxStableValue);
            this.y_S(e)?.SetUIActive(i)
        }
    }
    y_S(t)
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
    y$y(t, i)
    {
        var e = UE.Color.FromHex(t.OutlineColorHex);
        this.GetText(11)?.SetText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(t.MindsetNameKey));
        this.E$y(11, e);
        this.S_S();
        this.I$y()
    }
    S_S()
    {
        var t = GiantConfig_1.GiantConfig.GetLevelUnlock(this.r$y; this.o_S);
        i = this.HyS();
        e = (i ? t?.PostUnlockDesc1 : t?.PreUnlockDesc) ?? "";
        i = (i ? t?.PostUnlockDesc2 : "") ?? "";
        t = !StringUtils_1.StringUtils.IsNothing(e);
        e = (this.GetText(14)?.SetText(e ? GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(e) : ""); this.GetSprite(26)?.SetUIActive(t), !StringUtils_1.StringUtils.IsNothing(i));
        this.GetText(17)?.SetUIActive(e);
        this.GetSprite(27)?.SetUIActive(e);
        this.GetItem(15)?.SetUIActive(e), e && this.GetText(17)?.SetText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(i));
        this.OyS()
    }
    OyS()
    {
        var t = this.o_S >= this.w$y();
        i = t ? GiantConfig_1.GiantConfig.GetTextKeyTraitTitleMax() : GiantConfig_1.GiantConfig.GetTextKeyTraitTitleUpgrade();
        i = (this.GetText(28)?.SetText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(i)), t ? GiantConfig_1.GiantConfig.GetRewardTitleOfferingText(this.r$y) : GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(GiantConfig_1.GiantConfig.GetTextKeyRewardTitleUpgrade()));
        this.GetText(29)?.SetText(i)
    }
    I$y()
    {
        var t = this.HyS();
        i = this.GetText(14);
        e = this.GetText(17);
        s = this.GetSprite(26);
        r = this.GetSprite(27);
        i?.SetChangeColor(t, i.changeColor), e?.SetChangeColor(t, e.changeColor), s?.SetChangeColor(t, s.changeColor), r?.SetChangeColor(t, r.changeColor)
    }
    E$y(t, i)
    {
        this.GetText(t)?.SetFontOutlineColor(i)
    }
    Nqe()
    {
        this.GetText(12)?.SetText("Lv." + this.o_S)
    }
    HyS()
    {
        var t = this.p$y();
        return this.o_S < t || t >= this.w$y()
    }
    wxS()
    {
        return this.o_S < this.w$y() ? this.HyS() : ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.r$y) === Protocol_1.Aki.Protocol.Tby.Proto_MaxStableValue
    }
    KGt()
    {
        var t, i;
        void 0 !== this.H3e && (void 0 === (i = GiantConfig_1.GiantConfig.GetDeliveryReward(this.r$y)) ? this.H3e.RefreshByData([]) : (t = void 0 !== (t = i.DropIds[this.o_S - 1]) ? [t] : [i.MaxLevelDropId]; i = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemListByIdList(t); this.H3e.RefreshByData(i)))
    }
    C_S()
    {
        void 0 !== this.n_S && (this.E1u = this.M_S(); this.n_S.RefreshByData(this.E1u))
    }
    M_S()
    {
        const i = ModelManager_1.ModelManager.GiantModel;
        var t = i.GetEcoStatus(this.r$y) === Protocol_1.Aki.Protocol.Tby.Proto_MaxStableValue;
        e = [];
        for (const C of GiantConfig_1.GiantConfig.GetEcoItemAccessGroups(this.r$y))
        {
            var s = new Map;
            for (const E of C)
            {
                var r = i.GetAccessItemInfos(E.Id);
                if (void 0 !== r)
                    for (var [o, n] of r) s.set(o, (s.get(o) ?? 0) + n)
            }
            var a = [...s].filter(([, t]) => 0 < t).map(([t, i]) => (
            {
                ItemId: t,
                Count: i
            }));
            h = (a.sort((t, i) => GiantConfig_1.GiantConfig.GetItemQuality(t.ItemId) - GiantConfig_1.GiantConfig.GetItemQuality(i.ItemId)), C.some(t => i.GetAccessState(t.Id) === Protocol_1.Aki.Protocol.EMS.Proto_AccessLock));
            _ = a.reduce((t, i) => t + i.Count, 0);
            h = h ? 0 : _ <= 0 ? 2 : 1;
            _ = C.find(t => i.GetAccessState(t.Id) !== Protocol_1.Aki.Protocol.EMS.Proto_AccessLock && 0 < this.txM(t.Id));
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
                    OnGoto: this.a_S
                }), v && !l)
                for (const u of f) i.GetAccessState(u) !== Protocol_1.Aki.Protocol.EMS.Proto_AccessLock && i.MarkAccessReadSilently(u)
        }
        const c = t => 1 === t ? 0 : 0 === t ? 1 : 2;
        return e.sort((t, i) => c(t.State) - c(i.State)), e
    }
    txM(t)
    {
        var i;
        t = ModelManager_1.ModelManager.GiantModel.GetAccessItemInfos(t);
        if (void 0 === t) return 0;
        let e = 0;
        for ([, i] of t) e += i;
        return e
    }
    p_S()
    {
        if (void 0 !== this.s_S)
        {
            const i = ModelManager_1.ModelManager.InventoryModel;
            var t = GiantConfig_1.GiantConfig.GetEcoItemIds(this.r$y).sort((t, i) => GiantConfig_1.GiantConfig.GetItemQuality(i) - GiantConfig_1.GiantConfig.GetItemQuality(t)).map(t => (
            {
                ItemId: t,
                Count: i.GetItemCountByConfigId(t)
            }));
            this.s_S.RefreshByData(t)
        }
    }
    v_S(t)
    {
        t = t === Protocol_1.Aki.Protocol.Tby.Proto_MaxStableValue;
        this.GetItem(25)?.SetUIActive(t);
        this.GetItem(18)?.SetUIActive(!t);
        this.GetItem(21)?.SetUIActive(!t);
        this.GetButton(24)?.RootUIComp.SetUIActive(!this.G$y && !t)
    }
    d$y(t)
    {
        t = this.o_S + t;
        t < 1 || t > this.B$y() || (this.o_S = t; this.PlayOrReplaySequence("Switch"); this.S$y(); this.Nqe(); this.S_S(); this.I$y(); this.KGt())
    }
    B$y()
    {
        return this.w$y()
    }
    S$y()
    {
        var t = this.B$y();
        this.GetButton(7)?.RootUIComp.SetUIActive(1 < this.o_S);
        this.GetButton(8)?.RootUIComp.SetUIActive(this.o_S < t)
    }
    _$y()
    {
        return ModelManager_1.ModelManager.GiantModel.GetEcoStatus(this.r$y) === Protocol_1.Aki.Protocol.Tby.Z6n
    }
    w$y()
    {
        var t = GiantConfig_1.GiantConfig.GetEcoGoals(this.r$y).length;
        return 0 < t ? t + 1 : 1
    }
    p$y()
    {
        return GiantConfig_1.GiantConfig.GetEcoLevelByValue(this.r$y, ModelManager_1.ModelManager.GiantModel.GetStableValue(this.r$y))
    }
}
exports.GiantSystemQuestView = GiantSystemQuestView;
//# sourceMappingURL=GiantSystemQuestView.js.map
