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
        this.kFS = new Stack_1.Stack;
        this.GFS = new Stack_1.Stack;
        this.Giy = new Vector2D_1.Vector2D;
        this.qiy = new Vector2D_1.Vector2D;
        this.OFS = new Map;
        this.dhM = new DangoBrawlOutBackpackFocusMap_1.DangoBrawlOutBackpackFocusMap;
        this.lGS = void 0;
        this._GS = void 0;
        this.dB = 0;
        this.qFS = 0;
        this.FFS = 0;
        this.NFS = 0;
        this.VFS = [];
        this.HFS = [];
        this.qGe = [];
        this.nPM = new DangoBrawlOutBackpackTouchInput_1.DangoBrawlOutBackpackTouchInput;
        this.iGS = void 0;
        this.rGS = void 0;
        this.wcM = void 0;
        this.oGS = !1;
        this.nGS = !1;
        this.sGS = void 0;
        this.aGS = void 0;
        this.uGS = () =>
        {
            DangoBrawlOccupationBackpackPanel.cGS() && !this.oGS && (this.dGS(); this.mGS(); this.iGS?.ShowTips(!1))
        };
        this.gGS = () =>
        {
            DangoBrawlOccupationBackpackPanel.cGS() && !this.oGS && this.fGS()
        };
        this.CGS = () =>
        {
            DangoBrawlOccupationBackpackPanel.cGS() && !this.nGS && (this.pGS(); this.vGS(); this.rGS?.ShowTips(!1))
        };
        this.yGS = () =>
        {
            DangoBrawlOccupationBackpackPanel.cGS() && !this.nGS && this.SGS()
        };
        this.MGS = () =>
        {
            this.oGS = !1;
            this.dGS()
        };
        this.EGS = () =>
        {
            this.nGS = !1;
            this.pGS()
        };
        this.wGS = () =>
        {
            this.dGS();
            this.oGS ? this.vGS() : (this.mGS(); this.OnSmallTipsLock?.(); this.oGS = !0; this.iGS?.ShowTips(!0))
        };
        this.LGS = () =>
        {
            this.pGS();
            this.nGS ? this.mGS() : (this.vGS(); this.OnSmallTipsLock?.(); this.nGS = !0; this.rGS?.ShowTips(!0))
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
this.wGS], [12;
this.LGS]]
    }
    async OnBeforeStartAsync()
    {
        await this.FGS()
    }
    OnStart()
    {
        this.GetItem(0)?.SetUIActive(!1);
        this.GetItem(1)?.SetUIActive(!0);
        this.GetItem(5)?.SetUIActive(!1);
        this.lGS?.SetUIActive(!1);
        this._GS?.SetUIActive(!1);
        var t = this.GetItem(3);
        i = this.GetItem(4);
        void 0 !== t && void 0 !== i && (this.Giy.Set(-t.Width / 2, t.Height / 2); this.qiy.Set(-i.Width / 2, i.Height / 2))
    }
    SetBagTemplate(t)
    {
        this.lGS = t
    }
    SetBagItemTemplate(t)
    {
        this._GS = t
    }
    SetSmallTipsMask(t)
    {
        this.wcM = t;
        this.iGS?.SetMaskAttach(t);
        this.rGS?.SetMaskAttach(t)
    }
    CloseSmallTips()
    {
        this.vGS();
        this.mGS()
    }
    OnBeforeDestroy()
    {
        this.HGS();
        this.ClearItemSelected();
        this.nPM.Reset();
        this.jFS();
        this.$FS(this.kFS);
        this.$FS(this.GFS)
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
        return this.FFS
    }
    GetCoreItemDataList()
    {
        return this.HFS
    }
    lSd(t)
    {
        this.qGe.splice(0);
        this.qGe.push(...this.WFS(t));
        this.KFS()
    }
    KFS()
    {
        this.qFS = 0;
        this.FFS = 0;
        this.NFS = 0;
        this.HFS.splice(0);
        var t, i;
        a = new Set;
        for (const s of this.qGe) s.MyConfigId <= 0 || void 0 !== (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(s.MyConfigId)) && (this.qFS += t.Cost; this.FFS += t.Price; this.NFS += t.IsSpeItem ? 1 : 0; this.OFS.has(s.MyConfigId) || this.OFS.set(s.MyConfigId, t.IconOccupationScale); this.VFS.includes(s.MyConfigId)) && !a.has(s.MyConfigId) && (a.add(s.MyConfigId), (i = new DangoBrawlInterface_1.DangoBrawlOccupationWeaponItemData).WeaponId = t.Id; i.WeaponQuality = t.Quality; i.PanelPos = s.LeftTopPos; this.HFS.push(i));
        this.HFS.sort((t, i) => i.WeaponQuality - t.WeaponQuality)
    }
    async Refresh(t, i)
    {
        this.VFS = i;
        this.lSd(t), await this.RefreshPanelsAsync()
    }
    async RefreshPanelsAsync()
    {
        this.jFS(), await this.STv();
        this.VQv();
        this.QFS()
    }
    WFS(t)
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
        this.lGS?.SetUIActive(!1);
        this._GS?.SetUIActive(!1);
        var t = [];
        i = [];
        for (const s of this.qGe)(s.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Item ? i : t).push(s);
        var a = [];
        for (const e of t) a.push(this.ETv(e));
        for (const r of i) a.push(this.ITv(r));
        0 < a.length && await Promise.all(a), DangoBrawlOccupationBackpackPanel.ghM(this.mTv), DangoBrawlOccupationBackpackPanel.ghM(this.gTv);
        this.bvM(this.mTv; this.mTv);
        this.bvM(this.gTv; this.mTv)
    }
    static ghM(t)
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
    bvM(t, i)
    {
        t = this.DvM(t);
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
                        a.add(DangoBrawlOccupationBackpackPanel.AvM(r, h))
                    }
            }
            var o = 0 < a.size;
            for (const p of t)
                for (const B of p.Cells)
                {
                    var n = DangoBrawlOccupationBackpackPanel.AvM(B.RowIndex, B.ColIndex);
                    s.set(n, p), o || a.add(n)
                }
            for (const _ of t)
            {
                var c = _.Listener.NavigationMode;
                void 0 !== c && (c.TopActor = this.UvM(_, 0, s, a)?.Actor ?? _.Actor; c.DownActor = this.UvM(_, 1, s, a)?.Actor ?? _.Actor; c.LeftActor = this.UvM(_, 2, s, a)?.Actor ?? _.Actor; c.RightActor = this.UvM(_, 3, s, a)?.Actor ?? _.Actor; _.Listener.NavigationMode = c)
            }
        }
    }
    DvM(t)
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
    UvM(s, t, e, r)
    {
        const h = 0 === t || 1 === t;
        var o = new Map;
        n = 0 === t ? -1 : 1 === t ? 1 : 0;
        c = 2 === t ? -1 : 3 === t ? 1 : 0;
        l = new Set;
        for (const i of s.Cells) l.add(DangoBrawlOccupationBackpackPanel.AvM(i.RowIndex, i.ColIndex));
        var v = new Set;
        for (const u of s.Cells)
        {
            let i = u.RowIndex + n;
            a = u.ColIndex + c;
            for (; l.has(DangoBrawlOccupationBackpackPanel.AvM(i, a));) i += n, a += c;
            var p = DangoBrawlOccupationBackpackPanel.AvM(i, a);
            if (!v.has(p))
            {
                v.add(p);
                let t = 0;
                for (;;)
                {
                    var B = DangoBrawlOccupationBackpackPanel.AvM(i, a);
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
    static AvM(t, i)
    {
        return t + "," + i
    }
    BvM(t)
    {
        for (const i of t) DangoBrawlOccupationBackpackPanel.xvM(i)
    }
    static xvM(t)
    {
        var t = t.GetRootActor();
        i = t?.GetComponentByClass(UE.TsUiNavigationBehaviorListener_C.StaticClass());
        a = i?.NavigationMode;
        void 0 !== t && void 0 !== a && (a.TopActor = t; a.DownActor = t; a.LeftActor = t; a.RightActor = t; i.NavigationMode = a)
    }
    async ETv(t)
    {
        var i = await this.XFS(t.MyConfigId);
        void 0 !== i && (i.BindExData(t; this.dB; this.Giy), i.BindTouchInput(this.nPM); i.OnClickItem = this.OnClickItem; this.YFS(i, t.MyConfigId); this.mTv.push(i); this.dhM.Bind(i), DangoBrawlOccupationBackpackPanel.xvM(i); i.SetItemActive(!0), i.RefreshView())
    }
    async ITv(t)
    {
        var i = await this.zFS(t.MyConfigId);
        void 0 !== i && (i.BindExData(t; this.dB; this.qiy), i.BindTouchInput(this.nPM); i.OnClickItem = this.OnClickItem; this.YFS(i, t.MyConfigId); this.gTv.push(i); this.dhM.Bind(i), DangoBrawlOccupationBackpackPanel.xvM(i); i.SetItemActive(!0), i.RefreshView())
    }
    YFS(t, i)
    {
        i = this.OFS.get(i) ?? 1;
        t.ApplyIconScale(i)
    }
    async XFS(t)
    {
        t = DangoBrawlOccupationBackpackPanel.JFS(this.kFS, t);
        if (void 0 !== t) return t;
        var t = this.lGS;
        i = this.GetItem(3);
        if (void 0 !== t && void 0 !== i)
        {
            t = LguiUtil_1.LguiUtil.CopyItem(t, i);
            if (void 0 !== t) return t.SetUIActive(!0), await (i = new DangoBrawlOutBackpackBag_1.DangoBrawlOutBackpackBag).CreateThenShowByActorAsync(t.GetOwner()), i
        }
    }
    async zFS(t)
    {
        t = DangoBrawlOccupationBackpackPanel.JFS(this.GFS, t);
        if (void 0 !== t) return t;
        var t = this._GS;
        i = this.GetItem(4);
        if (void 0 !== t && void 0 !== i)
        {
            t = LguiUtil_1.LguiUtil.CopyItem(t, i);
            if (void 0 !== t) return t.SetUIActive(!0), await (i = new DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem).CreateThenShowByActorAsync(t.GetOwner()), i
        }
    }
    static JFS(i, a)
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
    VQv()
    {
        this.GetText(2)?.SetText(this.qFS.toString())
    }
    QFS()
    {
        this.GetText(13)?.SetText(this.NFS.toString())
    }
    async FGS()
    {
        this.iGS = new DangoBrawlSmallTips_1.DangoBrawlSmallTips;
        this.rGS = new DangoBrawlSmallTips_1.DangoBrawlSmallTips, await Promise.all([this.iGS.CreateByActorAsync(this.GetItem(17).GetOwner());
this.rGS.CreateByActorAsync(this.GetItem(19).GetOwner())]);
        this.iGS.SetUiActive(!1);
        this.rGS.SetUiActive(!1);
        this.iGS.SetMaskAttach(this.wcM);
        this.rGS.SetMaskAttach(this.wcM);
        this.iGS.SetKeepOpenItem(this.GetItem(1));
        this.rGS.SetKeepOpenItem(this.GetButton(12)?.GetRootComponent());
        this.iGS.OnTipsClosed = this.MGS;
        this.rGS.OnTipsClosed = this.EGS;
        this.iGS.Refresh(DangoBrawlDefine_1.EDangoBrawlTextKey.WeightTipsKey, DangoBrawlDefine_1.EDangoBrawlTextKey.WeightTipsDesc);
        this.rGS.Refresh(DangoBrawlDefine_1.EDangoBrawlTextKey.UniqueWeaponTipsKey, DangoBrawlDefine_1.EDangoBrawlTextKey.UniqueWeaponTipsDesc);
        var t = this.GetButton(16);
        t = (t?.OnPointEnterCallBack.Bind(this.uGS), t?.OnPointExitCallBack.Bind(this.gGS); this.GetButton(12));
        t?.OnPointEnterCallBack.Bind(this.CGS), t?.OnPointExitCallBack.Bind(this.yGS)
    }
    HGS()
    {
        this.dGS();
        this.pGS();
        this.oGS = !1;
        this.nGS = !1;
        var t = this.GetButton(16);
        t = (t?.OnPointEnterCallBack.Unbind(), t?.OnPointExitCallBack.Unbind(); this.GetButton(12));
        t?.OnPointEnterCallBack.Unbind(), t?.OnPointExitCallBack.Unbind(), void 0 !== this.iGS && (this.iGS.OnTipsClosed = void 0), void 0 !== this.rGS && (this.rGS.OnTipsClosed = void 0);
        this.OnSmallTipsLock = void 0
    }
    static cGS()
    {
        return !Info_1.Info.IsMobileInputModel()
    }
    fGS()
    {
        this.dGS();
        this.sGS = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.sGS = void 0;
            this.oGS || this.iGS?.Hide()
        }, DangoBrawlDefine_1.DangoBrawlConst.TipsHoverHideDelayMs)
    }
    SGS()
    {
        this.pGS();
        this.aGS = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.aGS = void 0;
            this.nGS || this.rGS?.Hide()
        }, DangoBrawlDefine_1.DangoBrawlConst.TipsHoverHideDelayMs)
    }
    dGS()
    {
        this.sGS?.Remove();
        this.sGS = void 0
    }
    pGS()
    {
        this.aGS?.Remove();
        this.aGS = void 0
    }
    vGS()
    {
        this.dGS();
        this.oGS = !1;
        this.iGS?.Hide()
    }
    mGS()
    {
        this.pGS();
        this.nGS = !1;
        this.rGS?.Hide()
    }
    TryGetFocusItem()
    {
        return this.dhM.TryFindFocusItem()
    }
    jFS()
    {
        this.SSf = void 0;
        this.dhM.Clear();
        this.nPM.Reset();
        this.BvM(this.mTv);
        this.BvM(this.gTv);
        for (const t of this.mTv) t.OnClickItem = void 0, t.ResetOnInit();
        this.kFS.Push(t);
        for (const i of this.gTv) i.OnClickItem = void 0, i.ResetOnInit();
        this.GFS.Push(i);
        this.mTv.splice(0);
        this.gTv.splice(0)
    }
    $FS(t)
    {
        for (; !t.Empty;) t.Pop().Destroy()
    }
}
exports.DangoBrawlOccupationBackpackPanel = DangoBrawlOccupationBackpackPanel;
//# sourceMappingURL=DangoBrawlOccupationBackpackPanel.js.map
