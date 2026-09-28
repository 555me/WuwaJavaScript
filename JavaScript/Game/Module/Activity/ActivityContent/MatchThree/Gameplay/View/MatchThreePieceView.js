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
        this.n$S = void 0;
        this.s$S = new Map;
        this.a$S = new Map;
        this.h$S = new Set;
        this.l$S = [];
        this.Jna = void 0;
        this._$S = void 0;
        this.u$S = void 0;
        this.c$S = void 0;
        this.r1M = void 0;
        this.dHS = void 0;
        this.mHS = 0;
        this.gHS = 1;
        this.fHS = 1;
        this.d$S = [];
        this.m$S = [];
        this.g$S = [];
        this.f$S = 0;
        this.kRe = new UE.Vector2D;
        this.C$S = 0;
        this.p$S = 1;
        this.v$S = 0;
        this.X9S = 0;
        this.Y9S = 0;
        this.$pt = void 0;
        this.b2t = void 0;
        this.whM = void 0;
        this.RhM = void 0;
        this.LhM = !1;
        this.PhM = 0;
        this.k0M = !1;
        this.y$S = !1;
        this.S$S = !1;
        this._cr = t =>
        {
            this.y$S && "Tip" === t && (this.S$S ? (this.y$S = !1, Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[StartHint] 棋子单元模板上没配 Tip 序列，交换提示不播", ["Type";
this.Type])) : this.M$S())
        };
        this.E$S = void 0;
        this.I$S = void 0;
        this.T$S = void 0;
        this.vjm = () => this.E$S?.(this.WU);
        this.btu = () => this.I$S?.(this.WU);
        this.kgo = () => this.T$S?.();
        this.bhM = (t, i) =>
        {
            "Clean" === t && "On" === i && this.whM && !this.LhM && (this.LhM = !0; this.DhM(this.RhM; this.PhM; this.whM))
        };
        this.R$S = t =>
        {
            var t = this.w$S(t);
            i = Math.min(t, 1) * this.f$S;
            let e = this.g$S.length - 1;
            for (let t = 1; t < this.g$S.length; t++)
                if (i <= this.g$S[t])
                {
                    e = t;
                    break
                } var s = this.g$S[e] - this.g$S[e - 1];
            s = s <= 0 ? 1 : (i - this.g$S[e - 1]) / s;
            t = 1 < t ? (t - 1) * this.Y9S : 0;
            this.kRe.Set(this.d$S[e - 1] + (this.d$S[e] - this.d$S[e - 1]) * s; this.m$S[e - 1] + (this.m$S[e] - this.m$S[e - 1]) * s - t);
            this.RootItem?.SetAnchorOffset(this.kRe), 0 < i && this.r1M && (s = this.r1M; this.r1M = void 0, s())
        };
        this.L$S = t => this.RootItem?.SetAnchorOffset(t);
        this.Eji = () =>
        {
            this.r1M = void 0;
            this.Jna = void 0;
            var t = this._$S;
            this._$S = void 0, t?.()
        }
    }
    static FallFlightDuration(t, i)
    {
        return this.P$S * Math.sqrt(Math.max(i <= 0 ? 1 : t / i, 1))
    }
    SetFallCurve(t, i, e, s)
    {
        this.dHS = t;
        this.mHS = i;
        this.gHS = e;
        this.fHS = s
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]]
    }
    G0M()
    {
        this.GetItem(1)?.SetAlpha(1);
        this.GetItem(2)?.SetAlpha(1);
        this.GetItem(3)?.SetAlpha(1);
        this.GetItem(4)?.SetAlpha(0);
        this.GetItem(5)?.SetUIActive(!1)
    }
    b$S()
    {
        this.G0M();
        this.n$S?.ResetVisualState()
    }
    BindData(t, i; e = !1)
    {
        this.WU = t;
        this.Type = i;
        this.k0M = e
    }
    BindCellStep(t, i)
    {
        this.X9S = t;
        this.Y9S = i
    }
    BindInput(t, i, e)
    {
        this.E$S = t;
        this.I$S = i;
        this.T$S = e
    }
    async OnBeforeStartAsync()
    {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.$pt.BindOnEndSequenceEvent(this._cr);
        this.b2t = this.RootItem.GetOwner();
        this.b2t?.OnSequencePlayEvent.Bind(this.bhM);
        this.SetLocationByRowCol(this.WU.Row; this.WU.Col);
        this.k0M && this.AhM(!1), await this.D$S(this.k0M);
        this.k0M ? (this.k0M = !1; this.G0M()) : this.b$S();
        this.A$S()
    }
    StartHint()
    {
        this.y$S || (this.y$S = !0; this.M$S())
    }
    StopHint()
    {
        this.y$S && (this.y$S = !1; this.$pt?.StopSequenceByKey("Tip", !1, !0))
    }
    M$S()
    {
        this.S$S = !0;
        this.$pt?.PlaySequencePurely("Tip");
        this.S$S = !1
    }
    A$S()
    {
        var t = this.GetButton(0);
        t?.IsValid() && (t.OnPointDownCallBack.Bind(this.vjm), t.OnPointEnterCallBack.Bind(this.btu), t.OnPointUpCallBack.Bind(this.kgo), t.OnPointCancelCallBack.Bind(this.kgo))
    }
    SetLocationByRowCol(t, i)
    {
        this.RootItem?.SetAnchorOffset(new UE.Vector2D(i * this.X9S, -t * this.Y9S))
    }
    SetType(t)
    {
        this.Type = t;
        this.D$S()
    }
    async SetTypeAsync(t)
    {
        return this.Type = t;
        this.D$S()
    }
    async O0M(t)
    {
        return this.Type = t;
        this.D$S(!0)
    }
    ResetForReuse(t, i)
    {
        this.U$S();
        this.StopHint();
        this.WU = t;
        this.Type = i;
        this.SetLocationByRowCol(t.Row, t.Col);
        this.D$S();
        this.RootItem?.SetUIActive(!0);
        this.AhM(!0);
        this.b$S()
    }
    async ResetForBoardRefreshAsync(t, i)
    {
        this.U$S();
        this.StopHint();
        this.WU = t;
        this.Type = i;
        this.SetLocationByRowCol(t.Row, t.Col);
        this.AhM(!1);
        this.RootItem?.SetUIActive(!0);
        this.G0M(), await this.D$S(!0)
    }
    SetVisible(t)
    {
        this.RootItem?.SetUIActive(t)
    }
    RecycleToPool()
    {
        this.U$S();
        this.StopHint();
        this.RefreshPieceState(void 0);
        this.RootItem?.SetUIActive(!1)
    }
    async D$S(t = !1)
    {
        var i, [e] = (0; MatchThreeGameplayDefine_1.GetPieceRes)(this.Type);
        this.n$S && this.PrefabId === e ? this.n$S.SetType(this.Type) : (this.n$S?.GetRootItem()?.SetUIActive(!1); this.PrefabId = e, (i = this.s$S.get(e)) ? ((this.n$S = i).GetRootItem()?.SetUIActive(!0); i.SetType(this.Type)) : ((i = MatchThreePieceView.B$S(this.Type)).BindData(this.Type, t); this.n$S = i; this.s$S.set(e, i), await this.x$S(i, e)))
    }
    async x$S(t, i)
    {
        await t.CreateThenShowByResourceIdAsync(i; this.GetItem(1));
        this.n$S !== t && t.GetRootItem()?.SetUIActive(!1)
    }
    static B$S(t)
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
        this.k$S(t, void 0)
    }
    RefreshLives(t)
    {
        this.n$S?.RefreshLives(t)
    }
    HasPopupInfo()
    {
        return !MatchThreeGameplayDefine_1.NormalPieceTypes.has(this.Type) || 0 < this.h$S.size
    }
    GetPopupFocusTileId()
    {
        if (this.h$S.has("UiItem_ItemSkillChain")) return MatchThreeGameplayDefine_1.MatchThreeSpecialTileId.Chain;
        if (this.h$S.has("UiItem_ItemArrowCross")) return MatchThreeGameplayDefine_1.MatchThreeSpecialTileId.Cross;
        if (this.h$S.has("UiItem_ItemArrowX")) return MatchThreeGameplayDefine_1.MatchThreeSpecialTileId.Bomb;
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
        this.l$S.length = 0;
        this.k$S(t; this.l$S);
        for (const i of this.l$S) await i
    }
    k$S(t, i)
    {
        if (this.h$S.clear(), t)
            for (const r of t.Components)
            {
                var e;
                s = MatchThreePieceView.G$S(r), [h, a] = (0; MatchThreeGameplayDefine_1.GetComponentRes)(s);
                h && (this.h$S.add(h), (e = this.a$S.get(h)) ? (MatchThreePieceView.O$S(MatchThreePieceView.q$S(e), i), e.Refresh(t, r)) : ((e = MatchThreePieceView.F$S(s)).Refresh(t, r); this.a$S.set(h, e), MatchThreePieceView.O$S(this.N$S(e, h, a), i)))
            }
        this.a$S.forEach((t, i) =>
        {
            this.h$S.has(i) || MatchThreePieceView.V$S(t)
        });
        this.n$S?.RefreshState(t)
    }
    static O$S(t, i)
    {
        i && i.push(t)
    }
    static async q$S(t)
    {
        t.IsShowOrShowing || await t.ShowAsync()
    }
    static V$S(t)
    {
        t.IsHideOrHiding || t.HideAsync()
    }
    doM()
    {
        for (const t of this.a$S.values()) MatchThreePieceView.V$S(t)
    }
    static G$S(t)
    {
        return t instanceof BombComponent_1.BombComponent ? 3 : t instanceof CrossClearComponent_1.CrossClearComponent ? 9 : t instanceof ChainComponent_1.ChainComponent ? 13 : 0
    }
    static F$S(t)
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
    async N$S(t, i, e)
    {
        await t.CreateThenShowByResourceIdAsync(i; this.GetItem(e));
        this.h$S.has(i) || MatchThreePieceView.V$S(t)
    }
    $$S()
    {
        this.s$S.forEach(t =>
        {
            t.Destroy()
        });
        this.s$S.clear();
        this.n$S = void 0;
        this.a$S.forEach(t =>
        {
            t.Destroy()
        });
        this.a$S.clear()
    }
    async PlayClearAsync(t, i)
    {
        return this.doM();
        this.W$S(this.Type, t, i)
    }
    async W$S(t, i, e)
    {
        switch (t)
        {
            case 1:
                return this.K$S(i, e);
            case 2:
                return this.Q$S();
            case 3:
                return this.X$S();
            case 4:
                return this.Y$S(i);
            default:
                return this.z$S(i)
        }
    }
    async z$S(t)
    {
        switch (t)
        {
            case 2:
                await this.J$S("ClearBomb");
                break;
            case 4:
                await this.J$S("ClearCross");
                break;
            case 1:
                await this.Z$S("Bomb");
                break;
            default:
                await this.Z$S("Remove")
        }
    }
    async Y$S(t)
    {
        switch (t)
        {
            case 2:
                await this.J$S("ClearBomb");
                break;
            case 4:
                await this.J$S("ClearCross");
                break;
            default:
                await this.Z$S("Close")
        }
    }
    async X$S()
    {
        return this.Z$S("Close")
    }
    async Q$S()
    {
        return this.Z$S("Close")
    }
    async K$S(t, i)
    {
        switch (t)
        {
            case 2:
            case 4:
                var e = this.PlayHitAsync();
                s = this.Z$S("Get");
                await e, await s;
                break;
            case 5:
                await this.Z$S("GetClear");
                break;
            case 6:
                this.n$S instanceof MatchThreeUltimatePieceItemView_1.MatchThreeUltimatePieceItemView && i ? await this.n$S.PlayFullAsync(i) : (i?.(), await this.Z$S("Full"));
                break;
            default:
                await this.Z$S("Get")
        }
    }
    async PlayHitAsync()
    {
        return this.J$S("ClearClose")
    }
    async PlaySpawnAsync()
    {
        return this.Z$S("Start")
    }
    async PlayRestartCleanAsync(t)
    {
        this.U$S();
        this.StopHint();
        this.UhM();
        var i = this.PhM;
        e = new CustomPromise_1.CustomPromise;
        this.whM = e;
        this.RhM = t;
        this.LhM = !1, await this.J$S("Clean"), i !== this.PhM || this.IsDestroyOrDestroying || (this.LhM || (0 === this.WU.Row && 0 === this.WU.Col && Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[PlayRestartCleanAsync] Clean 动画未收到 On 事件，动画结束后兜底刷新棋子"); this.LhM = !0; this.DhM(t, i, e)), await e.Promise, i !== this.PhM) || this.IsDestroyOrDestroying || (this.G0M(), void 0 !== t && void 0 !== this.n$S && (e = this.n$S.PlayBoardRefreshAsync(); this.AhM(!0), await e); i === this.PhM && (this.whM = void 0; this.RhM = void 0))
    }
    async DhM(t, i, e)
    {
        try
        {
            this.AhM(!1), void 0 === t ? this.RefreshPieceState(void 0) : (await this.O0M(t.Type), i !== this.PhM || this.IsDestroyOrDestroying || (await this.RefreshPieceStateAsync(t); i === this.PhM && this.IsDestroyOrDestroying))
        }
        finally
        {
            e.SetResult(void 0)
        }
    }
    UhM()
    {
        this.PhM++;
        this.RhM = void 0;
        this.LhM = !1;
        var t = this.whM;
        this.whM = void 0, t?.SetResult(void 0)
    }
    AhM(t)
    {
        this.GetItem(1)?.SetUIActive(t);
        this.GetItem(2)?.SetUIActive(t);
        this.GetItem(3)?.SetUIActive(t);
        this.GetButton(0)?.RootUIComp.SetRaycastTarget(t)
    }
    async PlayRecolorAsync(t)
    {
        await this.Z$S("GetXin"), await this.SetTypeAsync(t.Type);
        this.RefreshPieceState(t)
    }
    async J$S(t)
    {
        return this.$pt?.PlaySequenceAsync(t, new CustomPromise_1.CustomPromise).then(() =>
        {}) ?? Promise.resolve()
    }
    async Z$S(t)
    {
        return this.n$S?.PlayAnimAsync(t) ?? Promise.resolve()
    }
    async PlayFallTripAsync(t, i, e, s, h)
    {
        var a = t[i + e - 1];
        if (this.WU = new MatchThreeGameplayDefine_1.GridPosition(a.ToRow, a.ToCol); this.eWS(t, i, e), !this.RootItem || this.f$S <= 0) return this.SetLocationByRowCol(a.ToRow, a.ToCol), Promise.resolve();
        this.U$S();
        this.r1M = h;
        this.p$S = 0 < s ? s : MatchThreePieceView.FallFlightDuration(this.f$S; this.Y9S);
        this.C$S = this.dHS ? this.mHS : 0;
        this.v$S = this.dHS ? this.fHS - this.gHS : 0;
        e = this.C$S + this.p$S + this.v$S;
        h = t[i];
        return this.SetLocationByRowCol(h.FromRow, h.FromCol);
        this.c$S ??= (0, puerts_1.toManualReleaseDelegate)(this.R$S);
        this.Jna = UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World; this.c$S, 0, 1, e, 0, 0);
        this.Jna ? (s = new Promise(t => this._$S = t); this.Jna.OnCompleteCallBack.Bind(this.Eji), s) : (this.r1M = void 0; this.SetLocationByRowCol(a.ToRow, a.ToCol), Promise.resolve())
    }
    eWS(i, e, s)
    {
        this.d$S.length = 0;
        this.m$S.length = 0;
        this.g$S.length = 0;
        var t = i[e];
        this.d$S.push(t.FromCol * this.X9S);
        this.m$S.push(-t.FromRow * this.Y9S);
        this.g$S.push(0);
        let h = 0;
        for (let t = 0; t < s; t++)
        {
            var a = i[e + t];
            r = a.ToCol * this.X9S;
            a = -a.ToRow * this.Y9S;
            n = r - this.d$S[t];
            c = a - this.m$S[t];
            h += Math.sqrt(n * n + c * c);
            this.d$S.push(r);
            this.m$S.push(a);
            this.g$S.push(h)
        }
        this.f$S = h
    }
    w$S(t)
    {
        var i, e;
        return this.dHS ? (i = t * (this.C$S + this.p$S + this.v$S)) <= this.C$S ? 0 : (i -= this.C$S) < this.p$S ? (e = i / this.p$S; this.dHS.GetFloatValue(this.mHS + (this.gHS - this.mHS) * e)) : this.v$S <= 0 ? this.dHS.GetFloatValue(this.gHS) : (e = (i - this.p$S) / this.v$S; this.dHS.GetFloatValue(this.gHS + (this.fHS - this.gHS) * Math.min(e, 1))) : t * t
    }
    async PlaySwapAsync(t)
    {
        return this.WU = t;
        this.tWS(t.Row, t.Col, MatchThreePieceView.iWS, 12)
    }
    async PlaySwapFailAsync(t)
    {
        await this.tWS(t.Row, t.Col, MatchThreePieceView.iWS, 12), await this.tWS(this.WU.Row; this.WU.Col, MatchThreePieceView.iWS, 12)
    }
    async tWS(t, i, e, s)
    {
        return this.U$S();
        this.RootItem && (this.u$S ??= (0, puerts_1.toManualReleaseDelegate)(this.L$S); this.Jna = UE.LTweenBPLibrary.Vector2To(GlobalData_1.GlobalData.World; this.u$S, new UE.Vector2D(this.RootItem.GetAnchorOffsetX(); this.RootItem.GetAnchorOffsetY()), new UE.Vector2D(i * this.X9S, -t * this.Y9S), e, 0, s); this.Jna) ? (e = new Promise(t => this._$S = t); this.Jna.OnCompleteCallBack.Bind(this.Eji), e) : (this.SetLocationByRowCol(t, i), Promise.resolve())
    }
    U$S()
    {
        this.r1M = void 0;
        this.Jna?.IsValid() && this.Jna.Kill();
        this.Jna = void 0;
        var t = this._$S;
        this._$S = void 0, t?.()
    }
    OnBeforeDestroy()
    {
        this.y$S = !1;
        this.UhM();
        this.b2t?.OnSequencePlayEvent.Unbind();
        this.b2t = void 0;
        this.$pt?.Clear();
        this.$pt = void 0;
        this.$$S();
        this.U$S();
        this.u$S && (0, puerts_1.releaseManualReleaseDelegate)(this.L$S);
        this.u$S = void 0;
        this.c$S && (0, puerts_1.releaseManualReleaseDelegate)(this.R$S);
        this.c$S = void 0
    }
}(exports.MatchThreePieceView = MatchThreePieceView).iWS = .2, MatchThreePieceView.P$S = .13;
//# sourceMappingURL=MatchThreePieceView.js.map
