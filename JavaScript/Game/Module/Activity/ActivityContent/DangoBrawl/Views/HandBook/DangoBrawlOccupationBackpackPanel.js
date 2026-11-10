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
        this.lJS = new Stack_1.Stack;
        this._JS = new Stack_1.Stack;
        this.zry = new Vector2D_1.Vector2D;
        this.Jry = new Vector2D_1.Vector2D;
        this.uJS = new Map;
        this.BIM = new DangoBrawlOutBackpackFocusMap_1.DangoBrawlOutBackpackFocusMap;
        this.kQS = void 0;
        this.GQS = void 0;
        this.dB = 0;
        this.cJS = 0;
        this.dJS = 0;
        this.mJS = 0;
        this.gJS = [];
        this.fJS = [];
        this.qGe = [];
        this.KKM = new DangoBrawlOutBackpackTouchInput_1.DangoBrawlOutBackpackTouchInput;
        this.PQS = void 0;
        this.bQS = void 0;
        this.sDM = void 0;
        this.DQS = !1;
        this.AQS = !1;
        this.UQS = void 0;
        this.BQS = void 0;
        this.OQS = () =>
        {
            DangoBrawlOccupationBackpackPanel.qQS() && !this.DQS && (this.FQS(); this.NQS(); this.PQS?.ShowTips(!1))
        };
        this.VQS = () =>
        {
            DangoBrawlOccupationBackpackPanel.qQS() && !this.DQS && this.HQS()
        };
        this.jQS = () =>
        {
            DangoBrawlOccupationBackpackPanel.qQS() && !this.AQS && (this.$QS(); this.WQS(); this.bQS?.ShowTips(!1))
        };
        this.KQS = () =>
        {
            DangoBrawlOccupationBackpackPanel.qQS() && !this.AQS && this.QQS()
        };
        this.XQS = () =>
        {
            this.DQS = !1;
            this.FQS()
        };
        this.YQS = () =>
        {
            this.AQS = !1;
            this.$QS()
        };
        this.eXS = () =>
        {
            this.FQS();
            this.DQS ? this.WQS() : (this.NQS(); this.OnSmallTipsLock?.(); this.DQS = !0; this.PQS?.ShowTips(!0))
        };
        this.tXS = () =>
        {
            this.$QS();
            this.AQS ? this.NQS() : (this.WQS(); this.OnSmallTipsLock?.(); this.AQS = !0; this.bQS?.ShowTips(!0))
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
this.eXS], [12;
this.tXS]]
    }
    async OnBeforeStartAsync()
    {
        await this.dXS()
    }
    OnStart()
    {
        this.GetItem(0)?.SetUIActive(!1);
        this.GetItem(1)?.SetUIActive(!0);
        this.GetItem(5)?.SetUIActive(!1);
        this.kQS?.SetUIActive(!1);
        this.GQS?.SetUIActive(!1);
        var t = this.GetItem(3);
        i = this.GetItem(4);
        void 0 !== t && void 0 !== i && (this.zry.Set(-t.Width / 2, t.Height / 2); this.Jry.Set(-i.Width / 2, i.Height / 2))
    }
    SetBagTemplate(t)
    {
        this.kQS = t
    }
    SetBagItemTemplate(t)
    {
        this.GQS = t
    }
    SetSmallTipsMask(t)
    {
        this.sDM = t;
        this.PQS?.SetMaskAttach(t);
        this.bQS?.SetMaskAttach(t)
    }
    CloseSmallTips()
    {
        this.WQS();
        this.NQS()
    }
    OnBeforeDestroy()
    {
        this.fXS();
        this.ClearItemSelected();
        this.KKM.Reset();
        this.CJS();
        this.pJS(this.lJS);
        this.pJS(this._JS)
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
        return this.dJS
    }
    GetCoreItemDataList()
    {
        return this.fJS
    }
    lSd(t)
    {
        this.qGe.splice(0);
        this.qGe.push(...this.vJS(t));
        this.yJS()
    }
    yJS()
    {
        this.cJS = 0;
        this.dJS = 0;
        this.mJS = 0;
        this.fJS.splice(0);
        var t, i;
        a = new Set;
        for (const s of this.qGe) s.MyConfigId <= 0 || void 0 !== (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(s.MyConfigId)) && (this.cJS += t.Cost; this.dJS += t.Price; this.mJS += t.IsSpeItem ? 1 : 0; this.uJS.has(s.MyConfigId) || this.uJS.set(s.MyConfigId, t.IconOccupationScale); this.gJS.includes(s.MyConfigId)) && !a.has(s.MyConfigId) && (a.add(s.MyConfigId), (i = new DangoBrawlInterface_1.DangoBrawlOccupationWeaponItemData).WeaponId = t.Id; i.WeaponQuality = t.Quality; i.PanelPos = s.LeftTopPos; this.fJS.push(i));
        this.fJS.sort((t, i) => i.WeaponQuality - t.WeaponQuality)
    }
    async Refresh(t, i)
    {
        this.gJS = i;
        this.lSd(t), await this.RefreshPanelsAsync()
    }
    async RefreshPanelsAsync()
    {
        this.CJS(), await this.STv();
        this.pXv();
        this.SJS()
    }
    vJS(t)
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
        this.kQS?.SetUIActive(!1);
        this.GQS?.SetUIActive(!1);
        var t = [];
        i = [];
        for (const s of this.qGe)(s.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Item ? i : t).push(s);
        var a = [];
        for (const e of t) a.push(this.ETv(e));
        for (const r of i) a.push(this.ITv(r));
        0 < a.length && await Promise.all(a), DangoBrawlOccupationBackpackPanel.kIM(this.mTv), DangoBrawlOccupationBackpackPanel.kIM(this.gTv);
        this.pqM(this.mTv; this.mTv);
        this.pqM(this.gTv; this.mTv)
    }
    static kIM(t)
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
    pqM(t, i)
    {
        t = this.vqM(t);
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
                        a.add(DangoBrawlOccupationBackpackPanel.yqM(r, h))
                    }
            }
            var o = 0 < a.size;
            for (const p of t)
                for (const B of p.Cells)
                {
                    var n = DangoBrawlOccupationBackpackPanel.yqM(B.RowIndex, B.ColIndex);
                    s.set(n, p), o || a.add(n)
                }
            for (const _ of t)
            {
                var c = _.Listener.NavigationMode;
                void 0 !== c && (c.TopActor = this.SqM(_, 0, s, a)?.Actor ?? _.Actor; c.DownActor = this.SqM(_, 1, s, a)?.Actor ?? _.Actor; c.LeftActor = this.SqM(_, 2, s, a)?.Actor ?? _.Actor; c.RightActor = this.SqM(_, 3, s, a)?.Actor ?? _.Actor; _.Listener.NavigationMode = c)
            }
        }
    }
    vqM(t)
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
    SqM(s, t, e, r)
    {
        const h = 0 === t || 1 === t;
        var o = new Map;
        n = 0 === t ? -1 : 1 === t ? 1 : 0;
        c = 2 === t ? -1 : 3 === t ? 1 : 0;
        l = new Set;
        for (const i of s.Cells) l.add(DangoBrawlOccupationBackpackPanel.yqM(i.RowIndex, i.ColIndex));
        var v = new Set;
        for (const u of s.Cells)
        {
            let i = u.RowIndex + n;
            a = u.ColIndex + c;
            for (; l.has(DangoBrawlOccupationBackpackPanel.yqM(i, a));) i += n, a += c;
            var p = DangoBrawlOccupationBackpackPanel.yqM(i, a);
            if (!v.has(p))
            {
                v.add(p);
                let t = 0;
                for (;;)
                {
                    var B = DangoBrawlOccupationBackpackPanel.yqM(i, a);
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
    static yqM(t, i)
    {
        return t + "," + i
    }
    MqM(t)
    {
        for (const i of t) DangoBrawlOccupationBackpackPanel.EqM(i)
    }
    static EqM(t)
    {
        var t = t.GetRootActor();
        i = t?.GetComponentByClass(UE.TsUiNavigationBehaviorListener_C.StaticClass());
        a = i?.NavigationMode;
        void 0 !== t && void 0 !== a && (a.TopActor = t; a.DownActor = t; a.LeftActor = t; a.RightActor = t; i.NavigationMode = a)
    }
    async ETv(t)
    {
        var i = await this.MJS(t.MyConfigId);
        void 0 !== i && (i.BindExData(t; this.dB; this.zry), i.BindTouchInput(this.KKM); i.OnClickItem = this.OnClickItem; this.EJS(i, t.MyConfigId); this.mTv.push(i); this.BIM.Bind(i), DangoBrawlOccupationBackpackPanel.EqM(i); i.SetItemActive(!0), i.RefreshView())
    }
    async ITv(t)
    {
        var i = await this.IJS(t.MyConfigId);
        void 0 !== i && (i.BindExData(t; this.dB; this.Jry), i.BindTouchInput(this.KKM); i.OnClickItem = this.OnClickItem; this.EJS(i, t.MyConfigId); this.gTv.push(i); this.BIM.Bind(i), DangoBrawlOccupationBackpackPanel.EqM(i); i.SetItemActive(!0), i.RefreshView())
    }
    EJS(t, i)
    {
        i = this.uJS.get(i) ?? 1;
        t.ApplyIconScale(i)
    }
    async MJS(t)
    {
        t = DangoBrawlOccupationBackpackPanel.TJS(this.lJS, t);
        if (void 0 !== t) return t;
        var t = this.kQS;
        i = this.GetItem(3);
        if (void 0 !== t && void 0 !== i)
        {
            t = LguiUtil_1.LguiUtil.CopyItem(t, i);
            if (void 0 !== t) return t.SetUIActive(!0), await (i = new DangoBrawlOutBackpackBag_1.DangoBrawlOutBackpackBag).CreateThenShowByActorAsync(t.GetOwner()), i
        }
    }
    async IJS(t)
    {
        t = DangoBrawlOccupationBackpackPanel.TJS(this._JS, t);
        if (void 0 !== t) return t;
        var t = this.GQS;
        i = this.GetItem(4);
        if (void 0 !== t && void 0 !== i)
        {
            t = LguiUtil_1.LguiUtil.CopyItem(t, i);
            if (void 0 !== t) return t.SetUIActive(!0), await (i = new DangoBrawlOutBackpackBagItem_1.DangoBrawlOutBackpackBagItem).CreateThenShowByActorAsync(t.GetOwner()), i
        }
    }
    static TJS(i, a)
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
        this.GetText(2)?.SetText(this.cJS.toString())
    }
    SJS()
    {
        this.GetText(13)?.SetText(this.mJS.toString())
    }
    async dXS()
    {
        this.PQS = new DangoBrawlSmallTips_1.DangoBrawlSmallTips;
        this.bQS = new DangoBrawlSmallTips_1.DangoBrawlSmallTips, await Promise.all([this.PQS.CreateByActorAsync(this.GetItem(17).GetOwner());
this.bQS.CreateByActorAsync(this.GetItem(19).GetOwner())]);
        this.PQS.SetUiActive(!1);
        this.bQS.SetUiActive(!1);
        this.PQS.SetMaskAttach(this.sDM);
        this.bQS.SetMaskAttach(this.sDM);
        this.PQS.SetKeepOpenItem(this.GetItem(1));
        this.bQS.SetKeepOpenItem(this.GetButton(12)?.GetRootComponent());
        this.PQS.OnTipsClosed = this.XQS;
        this.bQS.OnTipsClosed = this.YQS;
        this.PQS.Refresh(DangoBrawlDefine_1.EDangoBrawlTextKey.WeightTipsKey, DangoBrawlDefine_1.EDangoBrawlTextKey.WeightTipsDesc);
        this.bQS.Refresh(DangoBrawlDefine_1.EDangoBrawlTextKey.UniqueWeaponTipsKey, DangoBrawlDefine_1.EDangoBrawlTextKey.UniqueWeaponTipsDesc);
        var t = this.GetButton(16);
        t = (t?.OnPointEnterCallBack.Bind(this.OQS), t?.OnPointExitCallBack.Bind(this.VQS); this.GetButton(12));
        t?.OnPointEnterCallBack.Bind(this.jQS), t?.OnPointExitCallBack.Bind(this.KQS)
    }
    fXS()
    {
        this.FQS();
        this.$QS();
        this.DQS = !1;
        this.AQS = !1;
        var t = this.GetButton(16);
        t = (t?.OnPointEnterCallBack.Unbind(), t?.OnPointExitCallBack.Unbind(); this.GetButton(12));
        t?.OnPointEnterCallBack.Unbind(), t?.OnPointExitCallBack.Unbind(), void 0 !== this.PQS && (this.PQS.OnTipsClosed = void 0), void 0 !== this.bQS && (this.bQS.OnTipsClosed = void 0);
        this.OnSmallTipsLock = void 0
    }
    static qQS()
    {
        return !Info_1.Info.IsMobileInputModel()
    }
    HQS()
    {
        this.FQS();
        this.UQS = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.UQS = void 0;
            this.DQS || this.PQS?.Hide()
        }, DangoBrawlDefine_1.DangoBrawlConst.TipsHoverHideDelayMs)
    }
    QQS()
    {
        this.$QS();
        this.BQS = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.BQS = void 0;
            this.AQS || this.bQS?.Hide()
        }, DangoBrawlDefine_1.DangoBrawlConst.TipsHoverHideDelayMs)
    }
    FQS()
    {
        this.UQS?.Remove();
        this.UQS = void 0
    }
    $QS()
    {
        this.BQS?.Remove();
        this.BQS = void 0
    }
    WQS()
    {
        this.FQS();
        this.DQS = !1;
        this.PQS?.Hide()
    }
    NQS()
    {
        this.$QS();
        this.AQS = !1;
        this.bQS?.Hide()
    }
    TryGetFocusItem()
    {
        return this.BIM.TryFindFocusItem()
    }
    CJS()
    {
        this.SSf = void 0;
        this.BIM.Clear();
        this.KKM.Reset();
        this.MqM(this.mTv);
        this.MqM(this.gTv);
        for (const t of this.mTv) t.OnClickItem = void 0, t.ResetOnInit();
        this.lJS.Push(t);
        for (const i of this.gTv) i.OnClickItem = void 0, i.ResetOnInit();
        this._JS.Push(i);
        this.mTv.splice(0);
        this.gTv.splice(0)
    }
    pJS(t)
    {
        for (; !t.Empty;) t.Pop().Destroy()
    }
}
exports.DangoBrawlOccupationBackpackPanel = DangoBrawlOccupationBackpackPanel;
//# sourceMappingURL=DangoBrawlOccupationBackpackPanel.js.map
