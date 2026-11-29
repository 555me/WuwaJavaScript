"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlOccupationBackpackPanel = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../../Core/Common/Info");
Stack_1 = require("../../../../../../../Core/Container/Stack");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlOutBackpackItemData_1 = require("../../Datas/DangoBrawlOutBackpackItemData");
DangoBrawlSmallTips_1 = require("../ItemTips/DangoBrawlSmallTips");
DangoBrawlOutBackpackBag_1 = require("../OutBackpack/DangoBrawlOutBackpackBag");
DangoBrawlOutBackpackBagItem_1 = require("../OutBackpack/DangoBrawlOutBackpackBagItem");
DangoBrawlOutBackpackFocusMap_1 = require("../OutBackpack/DangoBrawlOutBackpackFocusMap");
DangoBrawlOutBackpackTouchInput_1 = require("../OutBackpack/DangoBrawlOutBackpackTouchInput");
class DangoBrawlOccupationBackpackPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.OnItemClick = void 0;
        this.OnSmallTipsLock = void 0;
        this.SSf = void 0;
        this.mTv = [];
        this.gTv = [];
        this.ccM = new Stack_1.Stack;
        this.dcM = new Stack_1.Stack;
        this.zry = new Vector2D_1.Vector2D;
        this.Jry = new Vector2D_1.Vector2D;
        this.mcM = new Map;
        this.qOM = new DangoBrawlOutBackpackFocusMap_1.DangoBrawlOutBackpackFocusMap;
        this.qlM = void 0;
        this.FlM = void 0;
        this.dB = 0;
        this.gcM = 0;
        this.fcM = 0;
        this.CcM = 0;
        this.pcM = [];
        this.vcM = [];
        this.qGe = [];
        this.aCE = new DangoBrawlOutBackpackTouchInput_1.DangoBrawlOutBackpackTouchInput;
        this.AlM = void 0;
        this.UlM = void 0;
        this.J6M = void 0;
        this.BlM = !1;
        this.xlM = !1;
        this.klM = void 0;
        this.GlM = void 0;
        this.NlM = () =>
        {
            DangoBrawlOccupationBackpackPanel.VlM() && !this.BlM && (this.HlM(); this.jlM(); this.AlM?.ShowTips(!1))
        };
        this.$lM = () =>
        {
            DangoBrawlOccupationBackpackPanel.VlM() && !this.BlM && this.WlM()
        };
        this.KlM = () =>
        {
            DangoBrawlOccupationBackpackPanel.VlM() && !this.xlM && (this.QlM(); this.XlM(); this.UlM?.ShowTips(!1))
        };
        this.YlM = () =>
        {
            DangoBrawlOccupationBackpackPanel.VlM() && !this.xlM && this.zlM()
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
        this.r1M = () =>
        {
            this.HlM();
            this.BlM ? this.XlM() : (this.jlM(); this.OnSmallTipsLock?.(); this.BlM = !0; this.AlM?.ShowTips(!0))
        };
        this.o1M = () =>
        {
            this.QlM();
            this.xlM ? this.jlM() : (this.XlM(); this.OnSmallTipsLock?.(); this.xlM = !0; this.UlM?.ShowTips(!0))
        };
        this.OnClickItem = t =>
        {
            this.Ynu(t), void 0 !== t.MyItemData && this.OnItemClick?.(t.MyItemData)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [16, UE.UIButtonComponent], [12, UE.UIButtonComponent], [2, UE.UIText], [13, UE.UIText], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [17, UE.UIItem], [19, UE.UIItem]];
        this.BtnBindInfo = [[16;
this.r1M], [12;
this.o1M]]
    }
    async OnBeforeStartAsync()
    {
        await this.f1M()
    }
    OnStart()
    {
        this.GetItem(0)?.SetUIActive(!1);
        this.GetItem(1)?.SetUIActive(!0);
        this.GetItem(5)?.SetUIActive(!1);
        this.qlM?.SetUIActive(!1);
        this.FlM?.SetUIActive(!1);
        var t = this.GetItem(3);
        i = this.GetItem(4);
        void 0 !== t && void 0 !== i && (this.zry.Set(-t.Width / 2, t.Height / 2); this.Jry.Set(-i.Width / 2, i.Height / 2))
    }
    SetBagTemplate(t)
    {
        this.qlM = t
    }
    SetBagItemTemplate(t)
    {
        this.FlM = t
    }
    SetSmallTipsMask(t)
    {
        this.J6M = t;
        this.AlM?.SetMaskAttach(t);
        this.UlM?.SetMaskAttach(t)
    }
    CloseSmallTips()
    {
        this.XlM();
        this.jlM()
    }
    OnBeforeDestroy()
    {
        this.v1M();
        this.ClearItemSelected();
        this.aCE.Reset();
        this.ycM();
        this.ScM(this.ccM);
        this.ScM(this.dcM)
    }
    SetGridSize(t)
    {
        this.dB = t
    }
    SetItemSelected(t, i)
    {
        for (const h of this.mTv)
        {
            var a = h.MyItemData;
            if (void 0 !== a && a.MyConfigId === t)
            {
                var a = a.LeftTopPos;
                s = a.ColIndex;
                a = a.RowIndex;
                if (s === i.ColIndex && a === i.RowIndex) return void this.Ynu(h)
            }
        }
        for (const o of this.gTv)
        {
            var e = o.MyItemData;
            if (void 0 !== e && e.MyConfigId === t)
            {
                var e = e.LeftTopPos;
                r = e.ColIndex;
                e = e.RowIndex;
                if (r === i.ColIndex && e === i.RowIndex) return void this.Ynu(o)
            }
        }
    }
    ClearItemSelected()
    {
        this.SSf?.SetSelected(!1);
        this.SSf = void 0
    }
    Ynu(t)
    {
        var i;
        this.SSf !== t && (this.SSf?.SetSelected(!1), (i = (this.SSf = t) instanceof DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem ? t : void 0) instanceof DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem ? i.SetSelected(!0; this.qGe) : t.SetSelected(!0))
    }
    GetTotalPrice()
    {
        return this.fcM
    }
    GetCoreItemDataList()
    {
        return this.vcM
    }
    lSd(t)
    {
        this.qGe.splice(0);
        this.qGe.push(...this.McM(t));
        this.EcM()
    }
    EcM()
    {
        this.gcM = 0;
        this.fcM = 0;
        this.CcM = 0;
        this.vcM.splice(0);
        var t, i;
        a = new Set;
        for (const s of this.qGe) s.MyConfigId <= 0 || void 0 !== (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(s.MyConfigId)) && (this.gcM += t.Cost; this.fcM += t.Price; this.CcM += t.IsSpeItem ? 1 : 0; this.mcM.has(s.MyConfigId) || this.mcM.set(s.MyConfigId, t.IconOccupationScale); this.pcM.includes(s.MyConfigId)) && !a.has(s.MyConfigId) && (a.add(s.MyConfigId), (i = new DangoBrawlInterface_1.DangoBrawlOccupationWeaponItemData).WeaponId = t.Id; i.WeaponQuality = t.Quality; i.PanelPos = s.LeftTopPos; this.vcM.push(i));
        this.vcM.sort((t, i) => i.WeaponQuality - t.WeaponQuality)
    }
    async Refresh(t, i)
    {
        this.pcM = i;
        this.lSd(t), await this.RefreshPanelsAsync()
    }
    async RefreshPanelsAsync()
    {
        this.ycM(), await this.STv();
        this.pXv();
        this.IcM()
    }
    McM(t)
    {
        t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetLevelConfig(t);
        if (void 0 === t?.ItemList) return [];
        var i, a;
        s = [];
        for (const e of t.ItemList) "dangoBrawl" !== e.Type || (a = e.DataId; i = e.Direction, a <= 0) || (i = i, (a = new DangoBrawlOutBackpackItemData_1.DangoBrawlOutBackpackItemData(0, a, i)).LeftTopPos = new DangoBrawlInterface_1.PanelPos(e.Transform.Position.Y ?? 0, e.Transform.Position.X ?? 0), s.push(a));
        return s
    }
    async STv()
    {
        this.qlM?.SetUIActive(!1);
        this.FlM?.SetUIActive(!1);
        var t = [];
        i = [];
        for (const s of this.qGe)(s.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Item ? i : t).push(s);
        var a = [];
        for (const e of t) a.push(this.ETv(e));
        for (const r of i) a.push(this.ITv(r));
        0 < a.length && await Promise.all(a), DangoBrawlOccupationBackpackPanel.NOM(this.mTv), DangoBrawlOccupationBackpackPanel.NOM(this.gTv);
        this.OYM(this.mTv; this.mTv);
        this.OYM(this.gTv; this.mTv)
    }
    static NOM(t)
    {
        for (const s of t)
        {
            var i = s.MyItemData?.LeftTopPos;
            if (0 === i?.RowIndex && 0 === i.ColIndex)
            {
                var i = s.GetRootItem();
                i = (i?.SetHierarchyIndex(0), i?.GetOwner()?.GetComponentByClass(UE.TsUiNavigationBehaviorListener_C.StaticClass()));
                a = i?.GetNavigationGroup();
                void 0 !== a && (a.DefaultListener = i);
                break
            }
        }
    }
    OYM(t, i)
    {
        t = this.qYM(t);
        if (0 !== t.length)
        {
            var a = new Set;
            s = new Map;
            for (const l of i)
            {
                var e = l.MyItemData;
                if (void 0 !== e)
                    for (const v of e.PanelPosList)
                    {
                        var r = e.LeftTopPos.RowIndex + v.RowIndex;
                        h = e.LeftTopPos.ColIndex + v.ColIndex;
                        a.add(DangoBrawlOccupationBackpackPanel.FYM(r, h))
                    }
            }
            var o = 0 < a.size;
            for (const p of t)
                for (const B of p.Cells)
                {
                    var n = DangoBrawlOccupationBackpackPanel.FYM(B.RowIndex, B.ColIndex);
                    s.set(n, p), o || a.add(n)
                }
            for (const _ of t)
            {
                var c = _.Listener.NavigationMode;
                void 0 !== c && (c.TopActor = this.NYM(_, 0, s, a)?.Actor ?? _.Actor; c.DownActor = this.NYM(_, 1, s, a)?.Actor ?? _.Actor; c.LeftActor = this.NYM(_, 2, s, a)?.Actor ?? _.Actor; c.RightActor = this.NYM(_, 3, s, a)?.Actor ?? _.Actor; _.Listener.NavigationMode = c)
            }
        }
    }
    qYM(t)
    {
        var a = [];
        for (const i of t)
        {
            var s = i.MyItemData;
            e = i.GetRootActor();
            r = e?.GetComponentByClass(UE.TsUiNavigationBehaviorListener_C.StaticClass());
            if (void 0 !== s && void 0 !== e && void 0 !== r?.NavigationMode && r.IsCanFocus())
            {
                var h = [];
                let t = 0;
                i = 0;
                for (const n of s.PanelPosList)
                {
                    var o = new DangoBrawlInterface_1.PanelPos(s.LeftTopPos.RowIndex + n.RowIndex, s.LeftTopPos.ColIndex + n.ColIndex);
                    h.push(o), t += o.RowIndex, i += o.ColIndex
                }
                0 !== h.length && a.push(
                {
                    Actor: e,
                    Cells: h,
                    Listener: r,
                    CenterRow: t / h.length,
                    CenterCol: i / h.length,
                    StableOrder: 0
                })
            }
        }
        a.sort((t, i) =>
        {
            var a = t.CenterRow - i.CenterRow;
            return 0 != a ? a : t.CenterCol - i.CenterCol
        });
        for (let t = 0; t < a.length; t++) a[t].StableOrder = t;
        return a
    }
    NYM(s, t, e, r)
    {
        const h = 0 === t || 1 === t;
        var o = new Map;
        n = 0 === t ? -1 : 1 === t ? 1 : 0;
        c = 2 === t ? -1 : 3 === t ? 1 : 0;
        l = new Set;
        for (const i of s.Cells) l.add(DangoBrawlOccupationBackpackPanel.FYM(i.RowIndex, i.ColIndex));
        var v = new Set;
        for (const u of s.Cells)
        {
            let i = u.RowIndex + n;
            a = u.ColIndex + c;
            for (; l.has(DangoBrawlOccupationBackpackPanel.FYM(i, a));) i += n, a += c;
            var p = DangoBrawlOccupationBackpackPanel.FYM(i, a);
            if (!v.has(p))
            {
                v.add(p);
                let t = 0;
                for (;;)
                {
                    var B = DangoBrawlOccupationBackpackPanel.FYM(i, a);
                    if (!r.has(B)) break;
                    B = e.get(B);
                    if (void 0 !== B)
                    {
                        if (B === s) break;
                        var _ = o.get(B);
                        void 0 === _ ? o.set(B,
                        {
                            Item: B,
                            MinGap: t,
                            HitCount: 1
                        }) : (_.MinGap = Math.min(_.MinGap, t), _.HitCount++);
                        break
                    }
                    i += n, a += c, t++
                }
            }
        }
        return [...o.values()].sort((t, i) =>
        {
            var a = t.MinGap - i.MinGap;
            return 0 != a || 0 != (a = i.HitCount - t.HitCount) ? a : 0 != (a = h ? Math.abs(t.Item.CenterCol - s.CenterCol) - Math.abs(i.Item.CenterCol - s.CenterCol) : Math.abs(t.Item.CenterRow - s.CenterRow) - Math.abs(i.Item.CenterRow - s.CenterRow)) ? a : 0 != (a = h ? Math.abs(t.Item.CenterRow - s.CenterRow) - Math.abs(i.Item.CenterRow - s.CenterRow) : Math.abs(t.Item.CenterCol - s.CenterCol) - Math.abs(i.Item.CenterCol - s.CenterCol)) ? a : t.Item.StableOrder - i.Item.StableOrder
        })[0]?.Item
    }
    static FYM(t, i)
    {
        return t + "," + i
    }
    VYM(t)
    {
        for (const i of t) DangoBrawlOccupationBackpackPanel.HYM(i)
    }
    static HYM(t)
    {
        var t = t.GetRootActor();
        i = t?.GetComponentByClass(UE.TsUiNavigationBehaviorListener_C.StaticClass());
        a = i?.NavigationMode;
        void 0 !== t && void 0 !== a && (a.TopActor = t; a.DownActor = t; a.LeftActor = t; a.RightActor = t; i.NavigationMode = a)
    }
    async ETv(t)
    {
        var i = await this.TcM(t.MyConfigId);
        void 0 !== i && (i.BindExData(t; this.dB; this.zry), i.BindTouchInput(this.aCE); i.OnClickItem = this.OnClickItem; this.RcM(i, t.MyConfigId); this.mTv.push(i); this.qOM.Bind(i), DangoBrawlOccupationBackpackPanel.HYM(i); i.SetItemActive(!0), i.RefreshView())
    }
    async ITv(t)
    {
        var i = await this.wcM(t.MyConfigId);
        void 0 !== i && (i.BindExData(t; this.dB; this.Jry), i.BindTouchInput(this.aCE); i.OnClickItem = this.OnClickItem; this.RcM(i, t.MyConfigId); this.gTv.push(i); this.qOM.Bind(i), DangoBrawlOccupationBackpackPanel.HYM(i); i.SetItemActive(!0), i.RefreshView())
    }
    RcM(t, i)
    {
        i = this.mcM.get(i) ?? 1;
        t.ApplyIconScale(i)
    }
    async TcM(t)
    {
        t = DangoBrawlOccupationBackpackPanel.LcM(this.ccM, t);
        if (void 0 !== t) return t;
        var t = this.qlM;
        i = this.GetItem(3);
        if (void 0 !== t && void 0 !== i)
        {
            t = LguiUtil_1.LguiUtil.CopyItem(t, i);
            if (void 0 !== t) return t.SetUIActive(!0), await (i = new DangoBrawlOutBackpackBag_1.DangoBrawlOutBackpackBag).CreateThenShowByActorAsync(t.GetOwner()), i
        }
    }
    async wcM(t)
    {
        t = DangoBrawlOccupationBackpackPanel.LcM(this.dcM, t);
        if (void 0 !== t) return t;
        var t = this.FlM;
        i = this.GetItem(4);
        if (void 0 !== t && void 0 !== i)
        {
            t = LguiUtil_1.LguiUtil.CopyItem(t, i);
            if (void 0 !== t) return t.SetUIActive(!0), await (i = new DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem).CreateThenShowByActorAsync(t.GetOwner()), i
        }
    }
    static LcM(i, a)
    {
        if (!i.Empty)
        {
            if (0 < a)
            {
                var s = [];
                let t = void 0;
                for (; !i.Empty;)
                {
                    var e = i.Pop();
                    void 0 === t && e.MyItemData?.MyConfigId === a ? t = e : s.push(e)
                }
                for (let t = s.length - 1; 0 <= t; t--) i.Push(s[t]);
                if (void 0 !== t) return t
            }
            return i.Pop()
        }
    }
    pXv()
    {
        this.GetText(2)?.SetText(this.gcM.toString())
    }
    IcM()
    {
        this.GetText(13)?.SetText(this.CcM.toString())
    }
    async f1M()
    {
        this.AlM = new DangoBrawlSmallTips_1.DangoBrawlSmallTips;
        this.UlM = new DangoBrawlSmallTips_1.DangoBrawlSmallTips, await Promise.all([this.AlM.CreateByActorAsync(this.GetItem(17).GetOwner());
this.UlM.CreateByActorAsync(this.GetItem(19).GetOwner())]);
        this.AlM.SetUiActive(!1);
        this.UlM.SetUiActive(!1);
        this.AlM.SetMaskAttach(this.J6M);
        this.UlM.SetMaskAttach(this.J6M);
        this.AlM.SetKeepOpenItem(this.GetItem(1));
        this.UlM.SetKeepOpenItem(this.GetButton(12)?.GetRootComponent());
        this.AlM.OnTipsClosed = this.JlM;
        this.UlM.OnTipsClosed = this.ZlM;
        this.AlM.Refresh(DangoBrawlDefine_1.EDangoBrawlTextKey.WeightTipsKey, DangoBrawlDefine_1.EDangoBrawlTextKey.WeightTipsDesc);
        this.UlM.Refresh(DangoBrawlDefine_1.EDangoBrawlTextKey.UniqueWeaponTipsKey, DangoBrawlDefine_1.EDangoBrawlTextKey.UniqueWeaponTipsDesc);
        var t = this.GetButton(16);
        t = (t?.OnPointEnterCallBack.Bind(this.NlM), t?.OnPointExitCallBack.Bind(this.$lM); this.GetButton(12));
        t?.OnPointEnterCallBack.Bind(this.KlM), t?.OnPointExitCallBack.Bind(this.YlM)
    }
    v1M()
    {
        this.HlM();
        this.QlM();
        this.BlM = !1;
        this.xlM = !1;
        var t = this.GetButton(16);
        t = (t?.OnPointEnterCallBack.Unbind(), t?.OnPointExitCallBack.Unbind(); this.GetButton(12));
        t?.OnPointEnterCallBack.Unbind(), t?.OnPointExitCallBack.Unbind(), void 0 !== this.AlM && (this.AlM.OnTipsClosed = void 0), void 0 !== this.UlM && (this.UlM.OnTipsClosed = void 0);
        this.OnSmallTipsLock = void 0
    }
    static VlM()
    {
        return !Info_1.Info.IsMobileInputModel()
    }
    WlM()
    {
        this.HlM();
        this.klM = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.klM = void 0;
            this.BlM || this.AlM?.Hide()
        }, DangoBrawlDefine_1.DangoBrawlConst.TipsHoverHideDelayMs)
    }
    zlM()
    {
        this.QlM();
        this.GlM = TimerSystem_1.TimerSystem.Delay(() =>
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
        this.HlM();
        this.BlM = !1;
        this.AlM?.Hide()
    }
    jlM()
    {
        this.QlM();
        this.xlM = !1;
        this.UlM?.Hide()
    }
    TryGetFocusItem()
    {
        return this.qOM.TryFindFocusItem()
    }
    ycM()
    {
        this.SSf = void 0;
        this.qOM.Clear();
        this.aCE.Reset();
        this.VYM(this.mTv);
        this.VYM(this.gTv);
        for (const t of this.mTv) t.OnClickItem = void 0, t.ResetOnInit();
        this.ccM.Push(t);
        for (const i of this.gTv) i.OnClickItem = void 0, i.ResetOnInit();
        this.dcM.Push(i);
        this.mTv.splice(0);
        this.gTv.splice(0)
    }
    ScM(t)
    {
        for (; !t.Empty;) t.Pop().Destroy()
    }
}
exports.DangoBrawlOccupationBackpackPanel = DangoBrawlOccupationBackpackPanel;
//# sourceMappingURL=DangoBrawlOccupationBackpackPanel.js.map
