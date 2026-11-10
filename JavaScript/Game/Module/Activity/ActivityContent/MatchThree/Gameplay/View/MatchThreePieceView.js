"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreePieceView = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../../../Core/Common/Log");
GlobalData_1 = require("../../../../../../GlobalData");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
BombComponent_1 = require("../Core/Components/BombComponent");
ChainComponent_1 = require("../Core/Components/ChainComponent");
CrossClearComponent_1 = require("../Core/Components/CrossClearComponent");
MatchThreeGameplayDefine_1 = require("../MatchThreeGameplayDefine");
MatchThreeBombAdditionView_1 = require("./MatchThreeBombAdditionView");
MatchThreeChainAdditionView_1 = require("./MatchThreeChainAdditionView");
MatchThreeChargerPieceItemView_1 = require("./MatchThreeChargerPieceItemView");
MatchThreeCrossClearAdditionView_1 = require("./MatchThreeCrossClearAdditionView");
MatchThreeNormalPieceItemView_1 = require("./MatchThreeNormalPieceItemView");
MatchThreePieceAdditionView_1 = require("./MatchThreePieceAdditionView");
MatchThreePieceItemView_1 = require("./MatchThreePieceItemView");
MatchThreeUltimatePieceItemView_1 = require("./MatchThreeUltimatePieceItemView");
class MatchThreePieceView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.WU = void 0;
        this.Type = 1;
        this.PrefabId = "";
        this.blM = void 0;
        this.DlM = new Map;
        this.AlM = new Map;
        this.UlM = new Set;
        this.BlM = [];
        this.Jna = void 0;
        this.xlM = void 0;
        this.klM = void 0;
        this.GlM = void 0;
        this.BRM = void 0;
        this.qaM = void 0;
        this.FaM = 0;
        this.NaM = 1;
        this.VaM = 1;
        this.OlM = [];
        this.qlM = [];
        this.FlM = [];
        this.NlM = 0;
        this.kRe = new UE.Vector2D;
        this.VlM = 0;
        this.HlM = 1;
        this.jlM = 0;
        this.SaM = 0;
        this.MaM = 0;
        this.$pt = void 0;
        this.b2t = void 0;
        this.KIM = void 0;
        this.QIM = void 0;
        this.XIM = !1;
        this.YIM = 0;
        this.mkM = !1;
        this.$lM = !1;
        this.WlM = !1;
        this._cr = t =>
        {
            this.$lM && "Tip" === t && (this.WlM ? (this.$lM = !1, Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[StartHint] 棋子单元模板上没配 Tip 序列，交换提示不播", ["Type";
this.Type])) : this.KlM())
        };
        this.QlM = void 0;
        this.XlM = void 0;
        this.YlM = void 0;
        this.vjm = () => this.QlM?.(this.WU);
        this.btu = () => this.XlM?.(this.WU);
        this.kgo = () => this.YlM?.();
        this.zIM = (t, i) =>
        {
            "Clean" === t && "On" === i && this.KIM && !this.XIM && (this.XIM = !0; this.JIM(this.QIM; this.YIM; this.KIM))
        };
        this.zlM = t =>
        {
            var t = this.JlM(t);
            i = Math.min(t, 1) * this.NlM;
            let e = this.FlM.length - 1;
            for (let t = 1; t < this.FlM.length; t++)
                if (i <= this.FlM[t])
                {
                    e = t;
                    break
                } var s = this.FlM[e] - this.FlM[e - 1];
            s = s <= 0 ? 1 : (i - this.FlM[e - 1]) / s;
            t = 1 < t ? (t - 1) * this.MaM : 0;
            this.kRe.Set(this.OlM[e - 1] + (this.OlM[e] - this.OlM[e - 1]) * s; this.qlM[e - 1] + (this.qlM[e] - this.qlM[e - 1]) * s - t);
            this.RootItem?.SetAnchorOffset(this.kRe), 0 < i && this.BRM && (s = this.BRM; this.BRM = void 0, s())
        };
        this.ZlM = t => this.RootItem?.SetAnchorOffset(t);
        this.Eji = () =>
        {
            this.BRM = void 0;
            this.Jna = void 0;
            var t = this.xlM;
            this.xlM = void 0, t?.()
        }
    }
    static FallFlightDuration(t, i)
    {
        return this.e1M * Math.sqrt(Math.max(i <= 0 ? 1 : t / i, 1))
    }
    SetFallCurve(t, i, e, s)
    {
        this.qaM = t;
        this.FaM = i;
        this.NaM = e;
        this.VaM = s
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]]
    }
    gkM()
    {
        this.GetItem(1)?.SetAlpha(1);
        this.GetItem(2)?.SetAlpha(1);
        this.GetItem(3)?.SetAlpha(1);
        this.GetItem(4)?.SetAlpha(0);
        this.GetItem(5)?.SetUIActive(!1)
    }
    t1M()
    {
        this.gkM();
        this.blM?.ResetVisualState()
    }
    BindData(t, i; e = !1)
    {
        this.WU = t;
        this.Type = i;
        this.mkM = e
    }
    BindCellStep(t, i)
    {
        this.SaM = t;
        this.MaM = i
    }
    BindInput(t, i, e)
    {
        this.QlM = t;
        this.XlM = i;
        this.YlM = e
    }
    async OnBeforeStartAsync()
    {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.$pt.BindOnEndSequenceEvent(this._cr);
        this.b2t = this.RootItem.GetOwner();
        this.b2t?.OnSequencePlayEvent.Bind(this.zIM);
        this.SetLocationByRowCol(this.WU.Row; this.WU.Col);
        this.mkM && this.ZIM(!1), await this.i1M(this.mkM);
        this.mkM ? (this.mkM = !1; this.gkM()) : this.t1M();
        this.r1M()
    }
    StartHint()
    {
        this.$lM || (this.$lM = !0; this.KlM())
    }
    StopHint()
    {
        this.$lM && (this.$lM = !1; this.$pt?.StopSequenceByKey("Tip", !1, !0))
    }
    KlM()
    {
        this.WlM = !0;
        this.$pt?.PlaySequencePurely("Tip");
        this.WlM = !1
    }
    r1M()
    {
        var t = this.GetButton(0);
        t?.IsValid() && (t.OnPointDownCallBack.Bind(this.vjm), t.OnPointEnterCallBack.Bind(this.btu), t.OnPointUpCallBack.Bind(this.kgo), t.OnPointCancelCallBack.Bind(this.kgo))
    }
    SetLocationByRowCol(t, i)
    {
        this.RootItem?.SetAnchorOffset(new UE.Vector2D(i * this.SaM, -t * this.MaM))
    }
    SetType(t)
    {
        this.Type = t;
        this.i1M()
    }
    async SetTypeAsync(t)
    {
        return this.Type = t;
        this.i1M()
    }
    async fkM(t)
    {
        return this.Type = t;
        this.i1M(!0)
    }
    ResetForReuse(t, i)
    {
        this.o1M();
        this.StopHint();
        this.WU = t;
        this.Type = i;
        this.SetLocationByRowCol(t.Row, t.Col);
        this.i1M();
        this.RootItem?.SetUIActive(!0);
        this.ZIM(!0);
        this.t1M()
    }
    async ResetForBoardRefreshAsync(t, i)
    {
        this.o1M();
        this.StopHint();
        this.WU = t;
        this.Type = i;
        this.SetLocationByRowCol(t.Row, t.Col);
        this.ZIM(!1);
        this.RootItem?.SetUIActive(!0);
        this.gkM(), await this.i1M(!0)
    }
    SetVisible(t)
    {
        this.RootItem?.SetUIActive(t)
    }
    RecycleToPool()
    {
        this.o1M();
        this.StopHint();
        this.RefreshPieceState(void 0);
        this.RootItem?.SetUIActive(!1)
    }
    async i1M(t = !1)
    {
        var i, [e] = (0; MatchThreeGameplayDefine_1.GetPieceRes)(this.Type);
        this.blM && this.PrefabId === e ? this.blM.SetType(this.Type) : (this.blM?.GetRootItem()?.SetUIActive(!1); this.PrefabId = e, (i = this.DlM.get(e)) ? ((this.blM = i).GetRootItem()?.SetUIActive(!0); i.SetType(this.Type)) : ((i = MatchThreePieceView.n1M(this.Type)).BindData(this.Type, t); this.blM = i; this.DlM.set(e, i), await this.s1M(i, e)))
    }
    async s1M(t, i)
    {
        await t.CreateThenShowByResourceIdAsync(i; this.GetItem(1));
        this.blM !== t && t.GetRootItem()?.SetUIActive(!1)
    }
    static n1M(t)
    {
        switch (t)
        {
            case 3:
                return new MatchThreeChargerPieceItemView_1.MatchThreeChargerPieceItemView;
            case 1:
                return new MatchThreeUltimatePieceItemView_1.MatchThreeUltimatePieceItemView;
            case 4:
            case 2:
                return new MatchThreePieceItemView_1.MatchThreePieceItemView;
            default:
                return new MatchThreeNormalPieceItemView_1.MatchThreeNormalPieceItemView
        }
    }
    RefreshPieceState(t)
    {
        this.a1M(t, void 0)
    }
    RefreshLives(t)
    {
        this.blM?.RefreshLives(t)
    }
    HasPopupInfo()
    {
        return !MatchThreeGameplayDefine_1.NormalPieceTypes.has(this.Type) || 0 < this.UlM.size
    }
    GetPopupFocusTileId()
    {
        if (this.UlM.has("UiItem_ItemSkillChain")) return MatchThreeGameplayDefine_1.MatchThreeSpecialTileId.Chain;
        if (this.UlM.has("UiItem_ItemArrowCross")) return MatchThreeGameplayDefine_1.MatchThreeSpecialTileId.Cross;
        if (this.UlM.has("UiItem_ItemArrowX")) return MatchThreeGameplayDefine_1.MatchThreeSpecialTileId.Bomb;
        switch (this.Type)
        {
            case 1:
                return MatchThreeGameplayDefine_1.MatchThreeSpecialTileId.Ultimate;
            case 4:
                return MatchThreeGameplayDefine_1.MatchThreeSpecialTileId.Ice;
            case 3:
                return MatchThreeGameplayDefine_1.MatchThreeSpecialTileId.Charger;
            case 2:
                return MatchThreeGameplayDefine_1.MatchThreeSpecialTileId.Hourglass;
            default:
                return 0
        }
    }
    async RefreshPieceStateAsync(t)
    {
        this.BlM.length = 0;
        this.a1M(t; this.BlM);
        for (const i of this.BlM) await i
    }
    a1M(t, i)
    {
        if (this.UlM.clear(), t)
            for (const r of t.Components)
            {
                var e;
                s = MatchThreePieceView.h1M(r), [h, a] = (0; MatchThreeGameplayDefine_1.GetComponentRes)(s);
                h && (this.UlM.add(h), (e = this.AlM.get(h)) ? (MatchThreePieceView.l1M(MatchThreePieceView._1M(e), i), e.Refresh(t, r)) : ((e = MatchThreePieceView.u1M(s)).Refresh(t, r); this.AlM.set(h, e), MatchThreePieceView.l1M(this.c1M(e, h, a), i)))
            }
        this.AlM.forEach((t, i) =>
        {
            this.UlM.has(i) || MatchThreePieceView.d1M(t)
        });
        this.blM?.RefreshState(t)
    }
    static l1M(t, i)
    {
        i && i.push(t)
    }
    static async _1M(t)
    {
        t.IsShowOrShowing || await t.ShowAsync()
    }
    static d1M(t)
    {
        t.IsHideOrHiding || t.HideAsync()
    }
    xyM()
    {
        for (const t of this.AlM.values()) MatchThreePieceView.d1M(t)
    }
    static h1M(t)
    {
        return t instanceof BombComponent_1.BombComponent ? 3 : t instanceof CrossClearComponent_1.CrossClearComponent ? 9 : t instanceof ChainComponent_1.ChainComponent ? 13 : 0
    }
    static u1M(t)
    {
        switch (t)
        {
            case 3:
                return new MatchThreeBombAdditionView_1.MatchThreeBombAdditionView;
            case 9:
                return new MatchThreeCrossClearAdditionView_1.MatchThreeCrossClearAdditionView;
            case 13:
                return new MatchThreeChainAdditionView_1.MatchThreeChainAdditionView;
            default:
                return new MatchThreePieceAdditionView_1.MatchThreePieceAdditionView
        }
    }
    async c1M(t, i, e)
    {
        await t.CreateThenShowByResourceIdAsync(i; this.GetItem(e));
        this.UlM.has(i) || MatchThreePieceView.d1M(t)
    }
    f1M()
    {
        this.DlM.forEach(t =>
        {
            t.Destroy()
        });
        this.DlM.clear();
        this.blM = void 0;
        this.AlM.forEach(t =>
        {
            t.Destroy()
        });
        this.AlM.clear()
    }
    async PlayClearAsync(t, i)
    {
        return this.xyM();
        this.C1M(this.Type, t, i)
    }
    async C1M(t, i, e)
    {
        switch (t)
        {
            case 1:
                return this.p1M(i, e);
            case 2:
                return this.v1M();
            case 3:
                return this.y1M();
            case 4:
                return this.S1M(i);
            default:
                return this.M1M(i)
        }
    }
    async M1M(t)
    {
        switch (t)
        {
            case 2:
                await this.E1M("ClearBomb");
                break;
            case 4:
                await this.E1M("ClearCross");
                break;
            case 1:
                await this.I1M("Bomb");
                break;
            default:
                await this.I1M("Remove")
        }
    }
    async S1M(t)
    {
        switch (t)
        {
            case 2:
                await this.E1M("ClearBomb");
                break;
            case 4:
                await this.E1M("ClearCross");
                break;
            default:
                await this.I1M("Close")
        }
    }
    async y1M()
    {
        return this.I1M("Close")
    }
    async v1M()
    {
        return this.I1M("Close")
    }
    async p1M(t, i)
    {
        switch (t)
        {
            case 2:
            case 4:
                var e = this.PlayHitAsync();
                s = this.I1M("Get");
                await e, await s;
                break;
            case 5:
                await this.I1M("GetClear");
                break;
            case 6:
                this.blM instanceof MatchThreeUltimatePieceItemView_1.MatchThreeUltimatePieceItemView && i ? await this.blM.PlayFullAsync(i) : (i?.(), await this.I1M("Full"));
                break;
            default:
                await this.I1M("Get")
        }
    }
    async PlayHitAsync()
    {
        return this.E1M("ClearClose")
    }
    async PlaySpawnAsync()
    {
        return this.I1M("Start")
    }
    async PlayRestartCleanAsync(t)
    {
        this.o1M();
        this.StopHint();
        this.eTM();
        var i = this.YIM;
        e = new CustomPromise_1.CustomPromise;
        this.KIM = e;
        this.QIM = t;
        this.XIM = !1, await this.E1M("Clean"), i !== this.YIM || this.IsDestroyOrDestroying || (this.XIM || (0 === this.WU.Row && 0 === this.WU.Col && Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[PlayRestartCleanAsync] Clean 动画未收到 On 事件，动画结束后兜底刷新棋子"); this.XIM = !0; this.JIM(t, i, e)), await e.Promise, i !== this.YIM) || this.IsDestroyOrDestroying || (this.gkM(), void 0 !== t && void 0 !== this.blM && (e = this.blM.PlayBoardRefreshAsync(); this.ZIM(!0), await e); i === this.YIM && (this.KIM = void 0; this.QIM = void 0))
    }
    async JIM(t, i, e)
    {
        try
        {
            this.ZIM(!1), void 0 === t ? this.RefreshPieceState(void 0) : (await this.fkM(t.Type), i !== this.YIM || this.IsDestroyOrDestroying || (await this.RefreshPieceStateAsync(t); i === this.YIM && this.IsDestroyOrDestroying))
        }
        finally
        {
            e.SetResult(void 0)
        }
    }
    eTM()
    {
        this.YIM++;
        this.QIM = void 0;
        this.XIM = !1;
        var t = this.KIM;
        this.KIM = void 0, t?.SetResult(void 0)
    }
    ZIM(t)
    {
        this.GetItem(1)?.SetUIActive(t);
        this.GetItem(2)?.SetUIActive(t);
        this.GetItem(3)?.SetUIActive(t);
        this.GetButton(0)?.RootUIComp.SetRaycastTarget(t)
    }
    async PlayRecolorAsync(t)
    {
        await this.I1M("GetXin"), await this.SetTypeAsync(t.Type);
        this.RefreshPieceState(t)
    }
    async E1M(t)
    {
        return this.$pt?.PlaySequenceAsync(t, new CustomPromise_1.CustomPromise).then(() =>
        {}) ?? Promise.resolve()
    }
    async I1M(t)
    {
        return this.blM?.PlayAnimAsync(t) ?? Promise.resolve()
    }
    async PlayFallTripAsync(t, i, e, s, h)
    {
        var a = t[i + e - 1];
        if (this.WU = new MatchThreeGameplayDefine_1.GridPosition(a.ToRow, a.ToCol); this.T1M(t, i, e), !this.RootItem || this.NlM <= 0) return this.SetLocationByRowCol(a.ToRow, a.ToCol), Promise.resolve();
        this.o1M();
        this.BRM = h;
        this.HlM = 0 < s ? s : MatchThreePieceView.FallFlightDuration(this.NlM; this.MaM);
        this.VlM = this.qaM ? this.FaM : 0;
        this.jlM = this.qaM ? this.VaM - this.NaM : 0;
        e = this.VlM + this.HlM + this.jlM;
        h = t[i];
        return this.SetLocationByRowCol(h.FromRow, h.FromCol);
        this.GlM ??= (0, puerts_1.toManualReleaseDelegate)(this.zlM);
        this.Jna = UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World; this.GlM, 0, 1, e, 0, 0);
        this.Jna ? (s = new Promise(t => this.xlM = t); this.Jna.OnCompleteCallBack.Bind(this.Eji), s) : (this.BRM = void 0; this.SetLocationByRowCol(a.ToRow, a.ToCol), Promise.resolve())
    }
    T1M(i, e, s)
    {
        this.OlM.length = 0;
        this.qlM.length = 0;
        this.FlM.length = 0;
        var t = i[e];
        this.OlM.push(t.FromCol * this.SaM);
        this.qlM.push(-t.FromRow * this.MaM);
        this.FlM.push(0);
        let h = 0;
        for (let t = 0; t < s; t++)
        {
            var a = i[e + t];
            r = a.ToCol * this.SaM;
            a = -a.ToRow * this.MaM;
            n = r - this.OlM[t];
            c = a - this.qlM[t];
            h += Math.sqrt(n * n + c * c);
            this.OlM.push(r);
            this.qlM.push(a);
            this.FlM.push(h)
        }
        this.NlM = h
    }
    JlM(t)
    {
        var i, e;
        return this.qaM ? (i = t * (this.VlM + this.HlM + this.jlM)) <= this.VlM ? 0 : (i -= this.VlM) < this.HlM ? (e = i / this.HlM; this.qaM.GetFloatValue(this.FaM + (this.NaM - this.FaM) * e)) : this.jlM <= 0 ? this.qaM.GetFloatValue(this.NaM) : (e = (i - this.HlM) / this.jlM; this.qaM.GetFloatValue(this.NaM + (this.VaM - this.NaM) * Math.min(e, 1))) : t * t
    }
    async PlaySwapAsync(t)
    {
        return this.WU = t;
        this.R1M(t.Row, t.Col, MatchThreePieceView.w1M, 12)
    }
    async PlaySwapFailAsync(t)
    {
        await this.R1M(t.Row, t.Col, MatchThreePieceView.w1M, 12), await this.R1M(this.WU.Row; this.WU.Col, MatchThreePieceView.w1M, 12)
    }
    async R1M(t, i, e, s)
    {
        return this.o1M();
        this.RootItem && (this.klM ??= (0, puerts_1.toManualReleaseDelegate)(this.ZlM); this.Jna = UE.LTweenBPLibrary.Vector2To(GlobalData_1.GlobalData.World; this.klM, new UE.Vector2D(this.RootItem.GetAnchorOffsetX(); this.RootItem.GetAnchorOffsetY()), new UE.Vector2D(i * this.SaM, -t * this.MaM), e, 0, s); this.Jna) ? (e = new Promise(t => this.xlM = t); this.Jna.OnCompleteCallBack.Bind(this.Eji), e) : (this.SetLocationByRowCol(t, i), Promise.resolve())
    }
    o1M()
    {
        this.BRM = void 0;
        this.Jna?.IsValid() && this.Jna.Kill();
        this.Jna = void 0;
        var t = this.xlM;
        this.xlM = void 0, t?.()
    }
    OnBeforeDestroy()
    {
        this.$lM = !1;
        this.eTM();
        this.b2t?.OnSequencePlayEvent.Unbind();
        this.b2t = void 0;
        this.$pt?.Clear();
        this.$pt = void 0;
        this.f1M();
        this.o1M();
        this.klM && (0, puerts_1.releaseManualReleaseDelegate)(this.ZlM);
        this.klM = void 0;
        this.GlM && (0, puerts_1.releaseManualReleaseDelegate)(this.zlM);
        this.GlM = void 0
    }
}(exports.MatchThreePieceView = MatchThreePieceView).w1M = .2;
MatchThreePieceView.e1M = .13;
//# sourceMappingURL=MatchThreePieceView.js.map
