"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlPnlBackpack = exports.ESlotBgColorReason = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../../Core/Common/Info");
Log_1 = require("../../../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlBackpackItemData_1 = require("../../Datas/DangoBrawlBackpackItemData");
InteractionStateDefine_1 = require("../../Interaction/InteractionStateDefine");
DangoBrawlCombineUtil_1 = require("../../Util/DangoBrawlCombineUtil");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
DangoBrawlSmallTips_1 = require("../ItemTips/DangoBrawlSmallTips");
DangoBrawlCombineEnsureLineHost_1 = require("./DangoBrawlCombineEnsureLineHost");
DangoBrawlCombineItem_1 = require("./DangoBrawlCombineItem");
DangoBrawlPnlBackpackGrid_1 = require("./DangoBrawlPnlBackpackGrid");
DangoBrawlPnlBagItemView_1 = require("./DangoBrawlPnlBagItemView");
DangoBrawlPnlBagView_1 = require("./DangoBrawlPnlBagView");
var ESlotBgColorReason;
! function (i)
{
    i[i.None = 0] = "None";
    i[i.Dragging = 1] = "Dragging";
    i[i.Sticky = 2] = "Sticky";
    i[i.LayerMode = 4] = "LayerMode"
}(ESlotBgColorReason = exports.ESlotBgColorReason || (exports.ESlotBgColorReason = {}));
class DangoBrawlPnlBackpack extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ActData = void 0;
        this.mTv = [];
        this.gTv = [];
        this.I9v = [];
        this.dTv = new Map;
        this.EVv = [];
        this.dB = 0;
        this.GMy = 0;
        this.DlM = void 0;
        this.X8u = void 0;
        this.AlM = void 0;
        this.UlM = void 0;
        this.BlM = !1;
        this.xlM = !1;
        this.klM = void 0;
        this.GlM = void 0;
        this.OlM = void 0;
        this.qlM = void 0;
        this.FlM = void 0;
        this.NlM = () =>
        {
            DangoBrawlPnlBackpack.VlM() && !this.BlM && (this.HlM(); this.jlM(); this.AlM?.ShowTips(!1))
        };
        this.$lM = () =>
        {
            DangoBrawlPnlBackpack.VlM() && !this.BlM && this.WlM()
        };
        this.KlM = () =>
        {
            DangoBrawlPnlBackpack.VlM() && !this.xlM && (this.QlM(); this.XlM(); this.UlM?.ShowTips(!1))
        };
        this.YlM = () =>
        {
            DangoBrawlPnlBackpack.VlM() && !this.xlM && this.zlM()
        };
        this.JlM = () =>
        {
            this.BlM = !1;
            this.HlM()
        };
        this.ZlM = () =>
        {
            this.xlM = !1;
            this.QlM()
        };
        this.e1M = !1;
        this.t1M = new Set;
        this.i1M = !1;
        this.mXv = () =>
        {
            this.w9v()
        };
        this.r1M = () =>
        {
            this.HlM();
            this.BlM ? this.XlM() : (this.jlM(); this.BlM = !0; this.AlM?.ShowTips(!0))
        };
        this.o1M = () =>
        {
            this.QlM();
            this.xlM ? this.jlM() : (this.XlM(); this.xlM = !0; this.UlM?.ShowTips(!0))
        };
        this.YeM = i =>
        {
            i === InteractionStateDefine_1.EInteractionState.Sticky ? this.DlM |= ESlotBgColorReason.Sticky : this.DlM &= ~ESlotBgColorReason.Sticky;
            this.n1M()
        };
        this.Pgt = (i, t) =>
        {
            ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigTypeById(t) === DangoBrawlDefine_1.EDangoBrawlItemType.Bag && (this.DlM |= ESlotBgColorReason.Dragging);
            this.n1M()
        };
        this.IaM = () =>
        {
            this.DlM &= ~ESlotBgColorReason.Dragging;
            this.n1M()
        };
        this.b9v = i =>
        {
            i ? this.DlM |= ESlotBgColorReason.LayerMode : this.DlM &= ~ESlotBgColorReason.LayerMode;
            this.n1M()
        };
        this.tm = () =>
        {
            var i = this.D1y();
            for (const t of this.mTv) t.SetSelectedVisualState(t.MyUid === i);
            for (const e of this.gTv) e.SetSelectedVisualState(e.MyUid === i)
        };
        this.TVv = i =>
        {
            this.RemoveItemPanel(i);
            this.s1M()
        };
        this.a1M = (i, t, e, s, a, n) =>
        {
            this.h1M(t, s, i, a, n)
        };
        this.wVv = (i, t) =>
        {
            i === DangoBrawlDefine_1.EBagOpKind.BagToBag && (void 0 !== (i = this.LVv(t)) ? (this.gXv(i), i.RefreshView()) : this.FallbackAddItemPanel(t));
            this.s1M();
            this.l1M(t)
        };
        this.lnM = () =>
        {
            var i, t, e, s;
            a = new Map(this.ActData.BagpackData?.GetItemList().map(i => [i.MyUid, i]) ?? []);
            n = new Set;
            for (const o of this.mTv) n.add(o.MyUid);
            for (const r of this.gTv) n.add(r.MyUid);
            for (const h of n) a.has(h) || this.RemoveItemPanel(h);
            for ([i, t] of a) n.has(i) && void 0 !== (e = this.LVv(i)) && (s = !((s = e.MyItemData) instanceof DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData) || s.MyLeftTopPos.RowIndex !== t.MyLeftTopPos.RowIndex || s.MyLeftTopPos.ColIndex !== t.MyLeftTopPos.ColIndex || s.MyRotation !== t.MyRotation || s.MyConfigId !== t.MyConfigId, e.BindData(this.ActData, t; this.dB), s) && e.RefreshView();
            this._1M(a, n)
        };
        this.u1M = (i, t) =>
        {
            i !== DangoBrawlDefine_1.EDangoBrawlModifyType.Add && i !== DangoBrawlDefine_1.EDangoBrawlModifyType.Modify || this.l1M(t), i !== DangoBrawlDefine_1.EDangoBrawlModifyType.Modify && (this.c1M(); this.d1M())
        };
        this.m1M = (i, t) =>
        {
            i !== DangoBrawlDefine_1.EDangoBrawlModifyType.Modify && (this.c1M(); this.d1M())
        }
    }
    get wTv()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetTouchController()
    }
    get stM()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetViewRegistry()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIText], [14, UE.UIItem], [16, UE.UIButtonComponent], [18, UE.UIButtonComponent], [17, UE.UIItem], [19, UE.UIItem], [20, UE.UISprite]];
        this.BtnBindInfo = [[16;
this.r1M], [18;
this.o1M]]
    }
    async OnBeforeStartAsync()
    {
        var i = this.OpenParam;
        void 0 !== i && (this.ActData = i; this.g1M(), await Promise.all([this.yTv();
this.STv();
this.f1M();
this.L9v()]); this.w9v(); this.s1M(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged; this.tm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopSold; this.TVv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this.a1M), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.wVv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBackpackModified; this.u1M), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBenchModified; this.m1M), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.mXv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlFighterAttrChanged; this.mXv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.YeM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.lnM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragEndAnyWay; this.IaM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlLayerModeChanged; this.b9v))
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged; this.tm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopSold; this.TVv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this.a1M), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.wVv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBackpackModified; this.u1M), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBenchModified; this.m1M), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.mXv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlFighterAttrChanged; this.mXv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.YeM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagUpdated; this.lnM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragEndAnyWay; this.IaM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlLayerModeChanged; this.b9v);
        this.ClearHighlight();
        this.C1M();
        this.p1M();
        this.v1M()
    }
    get HitItem()
    {
        return this.GetItem(5)
    }
    SetBagTemplate(i)
    {
        this.qlM = i
    }
    SetBagItemTemplate(i)
    {
        this.FlM = i
    }
    SetItemTips(i)
    {
        this.X8u = i
    }
    SetOffsetY(i)
    {
        this.GMy = i
    }
    SetGridSize(i)
    {
        this.dB = i
    }
    SetCombineActive(i)
    {
        this.GetItem(7)?.SetUIActive(i)
    }
    SetDragOtherVisualState(i; t = void 0)
    {
        for (const e of this.mTv) !0 !== t?.has(e.MyUid) && e.SetDragOtherVisualState(i);
        for (const s of this.gTv) !0 !== t?.has(s.MyUid) && s.SetDragOtherVisualState(i)
    }
    w9v()
    {
        var i = ModelManager_1.ModelManager.DangoBrawlModel.GetDataController()?.GetDisplayCost() ?? 0;
        t = this.ActData.FightersServerData.GetSelfFighter()?.Cost ?? 0;
        t = (this.GetText(2)?.SetText(i + "/" + t), t < i);
        this.GetItem(0)?.SetUIActive(t);
        this.GetItem(1)?.SetUIActive(!t);
        this.GetText(2)?.SetColor(UE.Color.FromHex(t ? "ee4d4d" : "ffffff"))
    }
    s1M()
    {
        var t = this.ActData.FightersServerData.GetSelfFighter()?.RoleConfigId ?? 0;
        t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(t)?.NoSpeItemLimit ?? !1;
        if (this.GetItem(14)?.SetUIActive(t); this.GetText(13)?.SetUIActive(!t), !t)
        {
            let i = 0;
            t = this.ActData.BagpackData?.GetItemList();
            t = (void 0 !== t && (i += t.filter(i => !0 === ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(i.MyConfigId)?.IsSpeItem).length); this.ActData.BenchData?.GetItemList());
            t = (void 0 !== t && (i += t.filter(i => !0 === ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(i.MyConfigId)?.IsSpeItem).length); this.GetText(13));
            t?.SetText(i + "/1"), t?.SetChangeColor(1 <= i, t.changeColor)
        }
    }
    RefreshItemTips(i, t)
    {
        var e;
        i !== DangoBrawlDefine_1.DangoBrawlConst.UnvalidId && void 0 !== this.X8u && void 0 !== (e = this.LVv(i)) && (i = Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsData,
        {
            ItemId: e.MyConfigId,
            ItemUid: i,
            From: DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Bag,
            GridItem: e.GetRootItem(),
            GridSize: this.dB,
            ChangeY: this.GMy,
            ShowCombine: !0,
            OperationMode: t
        }); this.X8u.RefreshAndShow(i))
    }
    gXv(i)
    {
        var t = i.GetRootItem();
        void 0 !== t && t.IsValid() && (i = i.MyType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag, void 0 !== (i = this.GetItem(i ? 3 : 4))) && i.IsValid() && t.GetParentAsUIItem() !== i && DangoBrawlUtil_1.DangoBrawlUtil.ReparentMoveKeepWorld(t, i)
    }
    LVv(i)
    {
        for (const t of this.mTv)
            if (t.MyUid === i) return t;
        for (const e of this.gTv)
            if (e.MyUid === i) return e
    }
    async _1M(i, t)
    {
        var e, s;
        a = [];
        for ([e, s] of i) t.has(e) || a.push(this.IVv(s));
        0 < a.length && await Promise.all(a);
        this.c1M();
        this.w9v();
        this.s1M()
    }
    D1y()
    {
        var i = ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.GetContext().GetSelection();
        return i?.Source === DangoBrawlDefine_1.EDragSourceKind.Bag ? i.Id : DangoBrawlDefine_1.DangoBrawlConst.UnvalidId
    }
    GetFirstCombineItemRootItem()
    {
        return 0 < this.I9v.length ? this.I9v[0].GetRootItem() : void 0
    }
    GetCombineItemRootItem(i)
    {
        if (!(i < 0 || i >= this.I9v.length)) return this.I9v[i].GetRootItem()
    }
    GetBagRootItem(i)
    {
        if (!(i < 0))
        {
            var t = [...this.mTv];
            if (t.sort((i, t) =>
                {
                    i = i.MyItemData?.MyLeftTopPos ?? void 0;
                    t = t.MyItemData?.MyLeftTopPos ?? void 0;
                    return i.RowIndex !== t.RowIndex ? i.RowIndex - t.RowIndex : i.ColIndex - t.ColIndex
                }), !(t.length <= i)) return t[i].GetRootItem()
        }
    }
    GetFirstWeaponWeightRootItem()
    {
        for (const i of this.gTv)
            if (i.MyItemData?.MyType === DangoBrawlDefine_1.EDangoBrawlItemType.Weapon) return i.GetWeightRootItem()
    }
    async yTv()
    {
        var i = this.ActData.BagpackData;
        if (void 0 !== i)
        {
            var e = i.GetPanelPosDoublyList();
            s = this.GetItem(6);
            a = this.GetItem(5);
            n = (s.SetUIActive(!1); this.dB);
            o = [];
            for (let t = 0; t < e.length; t++)
                for (let i = 0; i < e[t].length; i++)
                {
                    var r = LguiUtil_1.LguiUtil.CopyItem(s, a);
                    r.SetUIActive(!0);
                    r.SetUIRelativeLocation(new UE.Vector(i * n, -t * n, 0));
                    const h = new DangoBrawlPnlBackpackGrid_1.DangoBrawlPnlBackpackGrid;
                    l = e[t][i];
                    this.dTv.set(DangoBrawlUtil_1.DangoBrawlUtil.GetPanelPosKey(l), h), o.push(h.CreateThenShowByActorAsync(r.GetOwner()).then(() =>
                    {
                        h.BindData(l)
                    }))
                }
            await Promise.all(o)
        }
    }
    async STv()
    {
        var i = this.ActData.BagpackData;
        if (void 0 !== i)
        {
            this.qlM?.SetUIActive(!1);
            this.FlM?.SetUIActive(!1);
            var t = [];
            for (const e of i.GetItemList()) t.push(this.IVv(e));
            await Promise.all(t)
        }
    }
    async ETv(i)
    {
        var t = this.qlM;
        e = this.GetItem(3);
        void 0 !== t && void 0 !== e && ((t = LguiUtil_1.LguiUtil.CopyItem(t, e)).SetUIActive(!0), (e = new DangoBrawlPnlBagView_1.DangoBrawlPnlBagView).SetSourceKind(DangoBrawlDefine_1.EDragSourceKind.Bag), e.BindData(this.ActData, i; this.dB); this.mTv.push(e), await e.CreateThenShowByActorAsync(t.GetOwner()); this.stM?.Register(i.MyUid, e); this.stM?.ConsumePendingProxy(i.MyUid)?.Destroy())
    }
    async ITv(i)
    {
        var t = this.FlM;
        e = this.GetItem(4);
        void 0 !== t && void 0 !== e && ((t = LguiUtil_1.LguiUtil.CopyItem(t, e)).SetUIActive(!0), (e = new DangoBrawlPnlBagItemView_1.DangoBrawlPnlBagItemView).SetSourceKind(DangoBrawlDefine_1.EDragSourceKind.Bag), e.BindData(this.ActData, i; this.dB); this.gTv.push(e), await e.CreateThenShowByActorAsync(t.GetOwner()); this.stM?.Register(i.MyUid, e); this.stM?.ConsumePendingProxy(i.MyUid)?.Destroy())
    }
    async IVv(i)
    {
        switch (i.MyTemplateType)
        {
            default:
            case DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag:
                await this.ETv(i);
                break;
            case DangoBrawlDefine_1.EDangoBrawlTemplateType.Item:
                await this.ITv(i)
        }
    }
    RemoveItemPanel(i)
    {
        (this.y1M(this.mTv, i) || this.y1M(this.gTv, i)) && this.stM?.Unregister(i)
    }
    CollectPanelUids(i)
    {
        for (const t of this.mTv) i.push(t.MyUid);
        for (const e of this.gTv) i.push(e.MyUid)
    }
    y1M(i, t)
    {
        var e = i.findIndex(i => i.MyUid === t);
        return !(e < 0 || (i[e].Destroy(), i.splice(e, 1), ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.GetContext().ClearSelectionIfMatch(DangoBrawlDefine_1.EDragSourceKind.Bag, t), 0))
    }
    async f1M()
    {
        this.AlM = new DangoBrawlSmallTips_1.DangoBrawlSmallTips;
        this.UlM = new DangoBrawlSmallTips_1.DangoBrawlSmallTips, await Promise.all([this.AlM.CreateByActorAsync(this.GetItem(17).GetOwner());
this.UlM.CreateByActorAsync(this.GetItem(19).GetOwner())]);
        this.AlM.SetUiActive(!1);
        this.UlM.SetUiActive(!1);
        this.AlM.SetKeepOpenItem(this.GetButton(16)?.GetRootComponent());
        this.UlM.SetKeepOpenItem(this.GetButton(18)?.GetRootComponent());
        this.AlM.OnTipsClosed = this.JlM;
        this.UlM.OnTipsClosed = this.ZlM;
        this.AlM.Refresh(DangoBrawlDefine_1.EDangoBrawlTextKey.WeightTipsKey, DangoBrawlDefine_1.EDangoBrawlTextKey.WeightTipsDesc);
        this.UlM.Refresh(DangoBrawlDefine_1.EDangoBrawlTextKey.UniqueWeaponTipsKey, DangoBrawlDefine_1.EDangoBrawlTextKey.UniqueWeaponTipsDesc);
        var i = this.GetButton(16);
        i = (i?.OnPointEnterCallBack.Bind(this.NlM), i?.OnPointExitCallBack.Bind(this.$lM); this.GetButton(18));
        i?.OnPointEnterCallBack.Bind(this.KlM), i?.OnPointExitCallBack.Bind(this.YlM)
    }
    v1M()
    {
        this.HlM();
        this.QlM();
        this.BlM = !1;
        this.xlM = !1;
        var i = this.GetButton(16);
        i = (i?.OnPointEnterCallBack.Unbind(), i?.OnPointExitCallBack.Unbind(); this.GetButton(18));
        i?.OnPointEnterCallBack.Unbind(), i?.OnPointExitCallBack.Unbind(), void 0 !== this.AlM && (this.AlM.OnTipsClosed = void 0), void 0 !== this.UlM && (this.UlM.OnTipsClosed = void 0)
    }
    static VlM()
    {
        return !Info_1.Info.IsMobileInputModel()
    }
    WlM()
    {
        this.HlM();
        this.klM = TimerSystem_1.TimerSystem.Delay(i =>
        {
            this.klM = void 0;
            this.BlM || this.AlM?.Hide()
        }, DangoBrawlDefine_1.DangoBrawlConst.TipsHoverHideDelayMs)
    }
    zlM()
    {
        this.QlM();
        this.GlM = TimerSystem_1.TimerSystem.Delay(i =>
        {
            this.GlM = void 0;
            this.xlM || this.UlM?.Hide()
        }, DangoBrawlDefine_1.DangoBrawlConst.TipsHoverHideDelayMs)
    }
    HlM()
    {
        this.klM?.Remove();
        this.klM = void 0
    }
    QlM()
    {
        this.GlM?.Remove();
        this.GlM = void 0
    }
    XlM()
    {
        this.HlM(), !(this.BlM = !1) === this.AlM?.GetActive() && this.AlM.Hide()
    }
    jlM()
    {
        this.QlM(), !(this.xlM = !1) === this.UlM?.GetActive() && this.UlM.Hide()
    }
    g1M()
    {
        this.OlM = new DangoBrawlCombineEnsureLineHost_1.DangoBrawlCombineEnsureLineHost(this.ActData; this.GetItem(11); this.GetItem(10); this.GetItem(5); this.dB)
    }
    p1M()
    {
        this.OlM?.Destroy();
        this.OlM = void 0
    }
    async h1M(i, t, e, s, a)
    {
        var n = this.LVv(e);
        o = void 0 !== n;
        if (o || Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[PlayComposeFxAsync] 跳过合成飞行动效：mainUid=${e} mainPanel=` + (void 0 !== n)), o)
        {
            var r;
            h = n.GetCombineFxAbsPos();
            l = [];
            for (let i = 0; i < s.length; i++)(i < a.length ? a[i] : DangoBrawlDefine_1.EDragSourceKind.Bag) === DangoBrawlDefine_1.EDragSourceKind.Bag && s[i] !== e && (r = this.LVv(s[i]) instanceof DangoBrawlPnlBagItemView_1.DangoBrawlPnlBagItemView ? this.LVv(s[i]) : void 0) instanceof DangoBrawlPnlBagItemView_1.DangoBrawlPnlBagItemView && l.push(r.PlayCombineSubAsync(h));
            0 < l.length && await Promise.all(l)
        }
        await Promise.all([this.S1M(o ? n : void 0, s, a);
this.M1M(i, t)]);
        this.s1M()
    }
    async S1M(i, t, e)
    {
        void 0 !== i && await i.PlayCombineMainAsync();
        for (let i = 0; i < t.length; i++)(i < e.length ? e[i] : DangoBrawlDefine_1.EDragSourceKind.Bag) === DangoBrawlDefine_1.EDragSourceKind.Bag && this.RemoveItemPanel(t[i])
    }
    async M1M(i, t)
    {
        t || void 0 !== (t = this.ActData.BagpackData?.GetItem(i)) && (await this.IVv(t), (t = this.LVv(i) instanceof DangoBrawlPnlBagItemView_1.DangoBrawlPnlBagItemView ? this.LVv(i) : void 0) instanceof DangoBrawlPnlBagItemView_1.DangoBrawlPnlBagItemView) && await t.PlayCombineFinishAsync()
    }
    c1M()
    {
        this.e1M || (this.e1M = !0; this.E1M())
    }
    async E1M()
    {
        await DangoBrawlUtil_1.DangoBrawlUtil.WaitFrame();
        this.e1M = !1, await this.L9v()
    }
    async L9v()
    {
        for (const i of this.I9v) i.Destroy();
        this.I9v.length = 0;
        var t = this.GetItem(9);
        e = this.GetItem(8);
        if (void 0 !== t && void 0 !== e)
        {
            t.SetUIActive(!1);
            let i = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.GetCombineDataListAll(this.ActData, [DangoBrawlDefine_1.EDragSourceKind.Bag, DangoBrawlDefine_1.EDragSourceKind.Bench]);
            if (0 !== (i = i.filter(i => !DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.IsBlockedByUniqueWeapon(this.ActData, i))).length)
            {
                var s = [];
                for (const n of i)
                {
                    var a = LguiUtil_1.LguiUtil.CopyItem(t, e);
                    a.SetUIActive(!0);
                    const o = new DangoBrawlCombineItem_1.DangoBrawlCombineItem;
                    r = (this.I9v.push(o), n);
                    s.push(o.CreateThenShowByActorAsync(a.GetOwner(); this.ActData).then(() =>
                    {
                        o.Refresh(r)
                    }))
                }
                await Promise.all(s)
            }
        }
    }
    C1M()
    {
        for (const i of this.I9v) i.Destroy();
        this.I9v.length = 0
    }
    l1M(i)
    {
        i <= 0 || (this.t1M.add(i); this.I1M())
    }
    async I1M()
    {
        if (!this.i1M && (this.i1M = !0, await DangoBrawlUtil_1.DangoBrawlUtil.WaitFrame(), await DangoBrawlUtil_1.DangoBrawlUtil.WaitFrame(); this.i1M = !1, 0 !== this.t1M.size))
        {
            var i = new Set(this.t1M);
            t = (this.t1M.clear(); this.ActData.BagpackData?.CollectStarMatches());
            if (void 0 !== t)
                for (const e of t) i.has(e.OwnerUid) ? this.LVv(e.OwnerUid)?.PlayStarActiveSeq(e.StarIndex) : i.has(e.SatisfierUid) && this.LVv(e.OwnerUid)?.PlayItemActiveSeq()
        }
    }
    n1M()
    {
        var i = this.GetSprite(20);
        i?.SetChangeColor(this.DlM !== ESlotBgColorReason.None, i.changeColor)
    }
    d1M()
    {
        for (const i of this.gTv) i.RebuildCombineGuideLinesIfShowing()
    }
    GetGridContainer()
    {
        return this.GetItem(5)
    }
    HighlightGrids(t, e)
    {
        if (Array.isArray(e)) this.T1M(t, e);
        else
        {
            var s = [];
            for (let i = 0; i < t.length; i++) s[i] = e;
            this.T1M(t, s)
        }
    }
    T1M(t, e)
    {
        var s = [];
        a = [];
        n = this.ActData.BagpackData?.GetPanelPosDoublyList();
        for (let i = 0; i < t.length; i++)
        {
            var o;
            r = t[i];
            void 0 === n || r.RowIndex < 0 || r.RowIndex >= n.length || (o = n[r.RowIndex], r.ColIndex < 0) || r.ColIndex >= o.length || (o = o[r.ColIndex], void 0 !== (r = this.dTv.get(DangoBrawlUtil_1.DangoBrawlUtil.GetPanelPosKey(o))) && (s.push(r), a.push(i < e.length ? e[i] : DangoBrawlDefine_1.EDangoBrawlGridState.Default)))
        }
        for (const i of this.EVv) s.includes(i) || i.SetGridState(DangoBrawlDefine_1.EDangoBrawlGridState.Default);
        for (let i = 0; i < s.length; i++) s[i].SetGridState(a[i]);
        this.EVv.length = 0;
        this.EVv.push(...s)
    }
    ClearHighlight()
    {
        for (const i of this.EVv) i.SetGridState(DangoBrawlDefine_1.EDangoBrawlGridState.Default);
        this.EVv.length = 0
    }
    DetachPanel(t)
    {
        let i = void 0;
        var e = this.mTv.findIndex(i => i.MyUid === t);
        s = this.gTv.findIndex(i => i.MyUid === t);
        if (0 <= e ? (i = this.mTv[e]; this.mTv.splice(e, 1)) : 0 <= s && (i = this.gTv[s]; this.gTv.splice(s, 1)), void 0 !== i) return this.stM?.Unregister(t);
        this.wTv?.GetContext().ClearSelectionIfMatch(DangoBrawlDefine_1.EDragSourceKind.Bag, t), i
    }
    AcceptPanel(i, t; e = 0)
    {
        var s;
        t instanceof DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData && void 0 !== (s = this.GetItem((t = t).MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag ? 3 : 4)) && (i.Migrate(s, DangoBrawlDefine_1.EDragSourceKind.Bag, t; this.dB), (s = i) instanceof DangoBrawlPnlBagView_1.DangoBrawlPnlBagView ? this.mTv.push(s) : s instanceof DangoBrawlPnlBagItemView_1.DangoBrawlPnlBagItemView && this.gTv.push(s); this.stM?.Register(t.MyUid, i); s = i instanceof DangoBrawlPnlBagItemView_1.DangoBrawlPnlBagItemView ? i : void 0) && this.stM?.RegisterLineOwner(t.MyUid, s)
    }
    TryRefreshPanel(i)
    {
        i = this.LVv(i);
        return void 0 !== i && (this.gXv(i), i.RefreshView(), !0)
    }
    FallbackAddItemPanel(i; t = 0)
    {
        i = this.ActData.BagpackData?.GetItem(i);
        void 0 !== i && this.IVv(i)
    }
}
exports.DangoBrawlPnlBackpack = DangoBrawlPnlBackpack;
//# sourceMappingURL=DangoBrawlPnlBackpack.js.map
