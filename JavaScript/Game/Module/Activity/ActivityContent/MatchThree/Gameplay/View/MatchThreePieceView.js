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
        this.UMM = void 0;
        this.BMM = new Map;
        this.xMM = new Map;
        this.kMM = new Set;
        this.GMM = [];
        this.Jna = void 0;
        this.OMM = void 0;
        this.qMM = void 0;
        this.FMM = void 0;
        this.E3M = void 0;
        this.VyM = void 0;
        this.HyM = 0;
        this.jyM = 1;
        this.$yM = 1;
        this.NMM = [];
        this.VMM = [];
        this.HMM = [];
        this.jMM = 0;
        this.kRe = new UE.Vector2D;
        this.$MM = 0;
        this.WMM = 1;
        this.KMM = 0;
        this.IyM = 0;
        this.TyM = 0;
        this.$pt = void 0;
        this.b2t = void 0;
        this.JOM = void 0;
        this.ZOM = void 0;
        this.eqM = !1;
        this.tqM = 0;
        this.jKM = !1;
        this.QMM = !1;
        this.XMM = !1;
        this._cr = t =>
        {
            this.QMM && "Tip" === t && (this.XMM ? (this.QMM = !1, Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[StartHint] 棋子单元模板上没配 Tip 序列，交换提示不播", ["Type";
this.Type])) : this.YMM())
        };
        this.zMM = void 0;
        this.JMM = void 0;
        this.ZMM = void 0;
        this.vjm = () => this.zMM?.(this.WU);
        this.btu = () => this.JMM?.(this.WU);
        this.kgo = () => this.ZMM?.();
        this.iqM = (t, i) =>
        {
            "Clean" === t && "On" === i && this.JOM && !this.eqM && (this.eqM = !0; this.rqM(this.ZOM; this.tqM; this.JOM))
        };
        this.eEM = t =>
        {
            var t = this.tEM(t);
            i = Math.min(t, 1) * this.jMM;
            let e = this.HMM.length - 1;
            for (let t = 1; t < this.HMM.length; t++)
                if (i <= this.HMM[t])
                {
                    e = t;
                    break
                } var s = this.HMM[e] - this.HMM[e - 1];
            s = s <= 0 ? 1 : (i - this.HMM[e - 1]) / s;
            t = 1 < t ? (t - 1) * this.TyM : 0;
            this.kRe.Set(this.NMM[e - 1] + (this.NMM[e] - this.NMM[e - 1]) * s; this.VMM[e - 1] + (this.VMM[e] - this.VMM[e - 1]) * s - t);
            this.RootItem?.SetAnchorOffset(this.kRe), 0 < i && this.E3M && (s = this.E3M; this.E3M = void 0, s())
        };
        this.iEM = t => this.RootItem?.SetAnchorOffset(t);
        this.Eji = () =>
        {
            this.E3M = void 0;
            this.Jna = void 0;
            var t = this.OMM;
            this.OMM = void 0, t?.()
        }
    }
    static FallFlightDuration(t, i)
    {
        return this.rEM * Math.sqrt(Math.max(i <= 0 ? 1 : t / i, 1))
    }
    SetFallCurve(t, i, e, s)
    {
        this.VyM = t;
        this.HyM = i;
        this.jyM = e;
        this.$yM = s
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]]
    }
    $KM()
    {
        this.GetItem(1)?.SetAlpha(1);
        this.GetItem(2)?.SetAlpha(1);
        this.GetItem(3)?.SetAlpha(1);
        this.GetItem(4)?.SetAlpha(0);
        this.GetItem(5)?.SetUIActive(!1)
    }
    oEM()
    {
        this.$KM();
        this.UMM?.ResetVisualState()
    }
    BindData(t, i; e = !1)
    {
        this.WU = t;
        this.Type = i;
        this.jKM = e
    }
    BindCellStep(t, i)
    {
        this.IyM = t;
        this.TyM = i
    }
    BindInput(t, i, e)
    {
        this.zMM = t;
        this.JMM = i;
        this.ZMM = e
    }
    async OnBeforeStartAsync()
    {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.$pt.BindOnEndSequenceEvent(this._cr);
        this.b2t = this.RootItem.GetOwner();
        this.b2t?.OnSequencePlayEvent.Bind(this.iqM);
        this.SetLocationByRowCol(this.WU.Row; this.WU.Col);
        this.jKM && this.oqM(!1), await this.nEM(this.jKM);
        this.jKM ? (this.jKM = !1; this.$KM()) : this.oEM();
        this.sEM()
    }
    StartHint()
    {
        this.QMM || (this.QMM = !0; this.YMM())
    }
    StopHint()
    {
        this.QMM && (this.QMM = !1; this.$pt?.StopSequenceByKey("Tip", !1, !0))
    }
    YMM()
    {
        this.XMM = !0;
        this.$pt?.PlaySequencePurely("Tip");
        this.XMM = !1
    }
    sEM()
    {
        var t = this.GetButton(0);
        t?.IsValid() && (t.OnPointDownCallBack.Bind(this.vjm), t.OnPointEnterCallBack.Bind(this.btu), t.OnPointUpCallBack.Bind(this.kgo), t.OnPointCancelCallBack.Bind(this.kgo))
    }
    SetLocationByRowCol(t, i)
    {
        this.RootItem?.SetAnchorOffset(new UE.Vector2D(i * this.IyM, -t * this.TyM))
    }
    SetType(t)
    {
        this.Type = t;
        this.nEM()
    }
    async SetTypeAsync(t)
    {
        return this.Type = t;
        this.nEM()
    }
    async WKM(t)
    {
        return this.Type = t;
        this.nEM(!0)
    }
    ResetForReuse(t, i)
    {
        this.aEM();
        this.StopHint();
        this.WU = t;
        this.Type = i;
        this.SetLocationByRowCol(t.Row, t.Col);
        this.nEM();
        this.RootItem?.SetUIActive(!0);
        this.oqM(!0);
        this.oEM()
    }
    async ResetForBoardRefreshAsync(t, i)
    {
        this.aEM();
        this.StopHint();
        this.WU = t;
        this.Type = i;
        this.SetLocationByRowCol(t.Row, t.Col);
        this.oqM(!1);
        this.RootItem?.SetUIActive(!0);
        this.$KM(), await this.nEM(!0)
    }
    SetVisible(t)
    {
        this.RootItem?.SetUIActive(t)
    }
    RecycleToPool()
    {
        this.aEM();
        this.StopHint();
        this.RefreshPieceState(void 0);
        this.RootItem?.SetUIActive(!1)
    }
    async nEM(t = !1)
    {
        var i, [e] = (0; MatchThreeGameplayDefine_1.GetPieceRes)(this.Type);
        this.UMM && this.PrefabId === e ? this.UMM.SetType(this.Type) : (this.UMM?.GetRootItem()?.SetUIActive(!1); this.PrefabId = e, (i = this.BMM.get(e)) ? ((this.UMM = i).GetRootItem()?.SetUIActive(!0); i.SetType(this.Type)) : ((i = MatchThreePieceView.hEM(this.Type)).BindData(this.Type, t); this.UMM = i; this.BMM.set(e, i), await this.lEM(i, e)))
    }
    async lEM(t, i)
    {
        await t.CreateThenShowByResourceIdAsync(i; this.GetItem(1));
        this.UMM !== t && t.GetRootItem()?.SetUIActive(!1)
    }
    static hEM(t)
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
        this._EM(t, void 0)
    }
    RefreshLives(t)
    {
        this.UMM?.RefreshLives(t)
    }
    HasPopupInfo()
    {
        return !MatchThreeGameplayDefine_1.NormalPieceTypes.has(this.Type) || 0 < this.kMM.size
    }
    GetPopupFocusTileId()
    {
        if (this.kMM.has("UiItem_ItemSkillChain")) return MatchThreeGameplayDefine_1.MatchThreeSpecialTileId.Chain;
        if (this.kMM.has("UiItem_ItemArrowCross")) return MatchThreeGameplayDefine_1.MatchThreeSpecialTileId.Cross;
        if (this.kMM.has("UiItem_ItemArrowX")) return MatchThreeGameplayDefine_1.MatchThreeSpecialTileId.Bomb;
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
        this.GMM.length = 0;
        this._EM(t; this.GMM);
        for (const i of this.GMM) await i
    }
    _EM(t, i)
    {
        if (this.kMM.clear(), t)
            for (const r of t.Components)
            {
                var e;
                s = MatchThreePieceView.uEM(r), [h, a] = (0; MatchThreeGameplayDefine_1.GetComponentRes)(s);
                h && (this.kMM.add(h), (e = this.xMM.get(h)) ? (MatchThreePieceView.cEM(MatchThreePieceView.dEM(e), i), e.Refresh(t, r)) : ((e = MatchThreePieceView.mEM(s)).Refresh(t, r); this.xMM.set(h, e), MatchThreePieceView.cEM(this.gEM(e, h, a), i)))
            }
        this.xMM.forEach((t, i) =>
        {
            this.kMM.has(i) || MatchThreePieceView.fEM(t)
        });
        this.UMM?.RefreshState(t)
    }
    static cEM(t, i)
    {
        i && i.push(t)
    }
    static async dEM(t)
    {
        t.IsShowOrShowing || await t.ShowAsync()
    }
    static fEM(t)
    {
        t.IsHideOrHiding || t.HideAsync()
    }
    qxM()
    {
        for (const t of this.xMM.values()) MatchThreePieceView.fEM(t)
    }
    static uEM(t)
    {
        return t instanceof BombComponent_1.BombComponent ? 3 : t instanceof CrossClearComponent_1.CrossClearComponent ? 9 : t instanceof ChainComponent_1.ChainComponent ? 13 : 0
    }
    static mEM(t)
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
    async gEM(t, i, e)
    {
        await t.CreateThenShowByResourceIdAsync(i; this.GetItem(e));
        this.kMM.has(i) || MatchThreePieceView.fEM(t)
    }
    vEM()
    {
        this.BMM.forEach(t =>
        {
            t.Destroy()
        });
        this.BMM.clear();
        this.UMM = void 0;
        this.xMM.forEach(t =>
        {
            t.Destroy()
        });
        this.xMM.clear()
    }
    async PlayClearAsync(t, i)
    {
        return this.qxM();
        this.yEM(this.Type, t, i)
    }
    async yEM(t, i, e)
    {
        switch (t)
        {
            case 1:
                return this.SEM(i, e);
            case 2:
                return this.MEM();
            case 3:
                return this.EEM();
            case 4:
                return this.IEM(i);
            default:
                return this.TEM(i)
        }
    }
    async TEM(t)
    {
        switch (t)
        {
            case 2:
                await this.REM("ClearBomb");
                break;
            case 4:
                await this.REM("ClearCross");
                break;
            case 1:
                await this.wEM("Bomb");
                break;
            default:
                await this.wEM("Remove")
        }
    }
    async IEM(t)
    {
        switch (t)
        {
            case 2:
                await this.REM("ClearBomb");
                break;
            case 4:
                await this.REM("ClearCross");
                break;
            default:
                await this.wEM("Close")
        }
    }
    async EEM()
    {
        return this.wEM("Close")
    }
    async MEM()
    {
        return this.wEM("Close")
    }
    async SEM(t, i)
    {
        switch (t)
        {
            case 2:
            case 4:
                var e = this.PlayHitAsync();
                s = this.wEM("Get");
                await e, await s;
                break;
            case 5:
                await this.wEM("GetClear");
                break;
            case 6:
                this.UMM instanceof MatchThreeUltimatePieceItemView_1.MatchThreeUltimatePieceItemView && i ? await this.UMM.PlayFullAsync(i) : (i?.(), await this.wEM("Full"));
                break;
            default:
                await this.wEM("Get")
        }
    }
    async PlayHitAsync()
    {
        return this.REM("ClearClose")
    }
    async PlaySpawnAsync()
    {
        return this.wEM("Start")
    }
    async PlayRestartCleanAsync(t)
    {
        this.aEM();
        this.StopHint();
        this.nqM();
        var i = this.tqM;
        e = new CustomPromise_1.CustomPromise;
        this.JOM = e;
        this.ZOM = t;
        this.eqM = !1, await this.REM("Clean"), i !== this.tqM || this.IsDestroyOrDestroying || (this.eqM || (0 === this.WU.Row && 0 === this.WU.Col && Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 97, "[PlayRestartCleanAsync] Clean 动画未收到 On 事件，动画结束后兜底刷新棋子"); this.eqM = !0; this.rqM(t, i, e)), await e.Promise, i !== this.tqM) || this.IsDestroyOrDestroying || (this.$KM(), void 0 !== t && void 0 !== this.UMM && (e = this.UMM.PlayBoardRefreshAsync(); this.oqM(!0), await e); i === this.tqM && (this.JOM = void 0; this.ZOM = void 0))
    }
    async rqM(t, i, e)
    {
        try
        {
            this.oqM(!1), void 0 === t ? this.RefreshPieceState(void 0) : (await this.WKM(t.Type), i !== this.tqM || this.IsDestroyOrDestroying || (await this.RefreshPieceStateAsync(t); i === this.tqM && this.IsDestroyOrDestroying))
        }
        finally
        {
            e.SetResult(void 0)
        }
    }
    nqM()
    {
        this.tqM++;
        this.ZOM = void 0;
        this.eqM = !1;
        var t = this.JOM;
        this.JOM = void 0, t?.SetResult(void 0)
    }
    oqM(t)
    {
        this.GetItem(1)?.SetUIActive(t);
        this.GetItem(2)?.SetUIActive(t);
        this.GetItem(3)?.SetUIActive(t);
        this.GetButton(0)?.RootUIComp.SetRaycastTarget(t)
    }
    async PlayRecolorAsync(t)
    {
        await this.wEM("GetXin"), await this.SetTypeAsync(t.Type);
        this.RefreshPieceState(t)
    }
    async REM(t)
    {
        return this.$pt?.PlaySequenceAsync(t, new CustomPromise_1.CustomPromise).then(() =>
        {}) ?? Promise.resolve()
    }
    async wEM(t)
    {
        return this.UMM?.PlayAnimAsync(t) ?? Promise.resolve()
    }
    async PlayFallTripAsync(t, i, e, s, h)
    {
        var a = t[i + e - 1];
        if (this.WU = new MatchThreeGameplayDefine_1.GridPosition(a.ToRow, a.ToCol); this.LEM(t, i, e), !this.RootItem || this.jMM <= 0) return this.SetLocationByRowCol(a.ToRow, a.ToCol), Promise.resolve();
        this.aEM();
        this.E3M = h;
        this.WMM = 0 < s ? s : MatchThreePieceView.FallFlightDuration(this.jMM; this.TyM);
        this.$MM = this.VyM ? this.HyM : 0;
        this.KMM = this.VyM ? this.$yM - this.jyM : 0;
        e = this.$MM + this.WMM + this.KMM;
        h = t[i];
        return this.SetLocationByRowCol(h.FromRow, h.FromCol);
        this.FMM ??= (0, puerts_1.toManualReleaseDelegate)(this.eEM);
        this.Jna = UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World; this.FMM, 0, 1, e, 0, 0);
        this.Jna ? (s = new Promise(t => this.OMM = t); this.Jna.OnCompleteCallBack.Bind(this.Eji), s) : (this.E3M = void 0; this.SetLocationByRowCol(a.ToRow, a.ToCol), Promise.resolve())
    }
    LEM(i, e, s)
    {
        this.NMM.length = 0;
        this.VMM.length = 0;
        this.HMM.length = 0;
        var t = i[e];
        this.NMM.push(t.FromCol * this.IyM);
        this.VMM.push(-t.FromRow * this.TyM);
        this.HMM.push(0);
        let h = 0;
        for (let t = 0; t < s; t++)
        {
            var a = i[e + t];
            r = a.ToCol * this.IyM;
            a = -a.ToRow * this.TyM;
            n = r - this.NMM[t];
            c = a - this.VMM[t];
            h += Math.sqrt(n * n + c * c);
            this.NMM.push(r);
            this.VMM.push(a);
            this.HMM.push(h)
        }
        this.jMM = h
    }
    tEM(t)
    {
        var i, e;
        return this.VyM ? (i = t * (this.$MM + this.WMM + this.KMM)) <= this.$MM ? 0 : (i -= this.$MM) < this.WMM ? (e = i / this.WMM; this.VyM.GetFloatValue(this.HyM + (this.jyM - this.HyM) * e)) : this.KMM <= 0 ? this.VyM.GetFloatValue(this.jyM) : (e = (i - this.WMM) / this.KMM; this.VyM.GetFloatValue(this.jyM + (this.$yM - this.jyM) * Math.min(e, 1))) : t * t
    }
    async PlaySwapAsync(t)
    {
        return this.WU = t;
        this.PEM(t.Row, t.Col, MatchThreePieceView.bEM, 12)
    }
    async PlaySwapFailAsync(t)
    {
        await this.PEM(t.Row, t.Col, MatchThreePieceView.bEM, 12), await this.PEM(this.WU.Row; this.WU.Col, MatchThreePieceView.bEM, 12)
    }
    async PEM(t, i, e, s)
    {
        return this.aEM();
        this.RootItem && (this.qMM ??= (0, puerts_1.toManualReleaseDelegate)(this.iEM); this.Jna = UE.LTweenBPLibrary.Vector2To(GlobalData_1.GlobalData.World; this.qMM, new UE.Vector2D(this.RootItem.GetAnchorOffsetX(); this.RootItem.GetAnchorOffsetY()), new UE.Vector2D(i * this.IyM, -t * this.TyM), e, 0, s); this.Jna) ? (e = new Promise(t => this.OMM = t); this.Jna.OnCompleteCallBack.Bind(this.Eji), e) : (this.SetLocationByRowCol(t, i), Promise.resolve())
    }
    aEM()
    {
        this.E3M = void 0;
        this.Jna?.IsValid() && this.Jna.Kill();
        this.Jna = void 0;
        var t = this.OMM;
        this.OMM = void 0, t?.()
    }
    OnBeforeDestroy()
    {
        this.QMM = !1;
        this.nqM();
        this.b2t?.OnSequencePlayEvent.Unbind();
        this.b2t = void 0;
        this.$pt?.Clear();
        this.$pt = void 0;
        this.vEM();
        this.aEM();
        this.qMM && (0, puerts_1.releaseManualReleaseDelegate)(this.iEM);
        this.qMM = void 0;
        this.FMM && (0, puerts_1.releaseManualReleaseDelegate)(this.eEM);
        this.FMM = void 0
    }
}(exports.MatchThreePieceView = MatchThreePieceView).bEM = .2;
MatchThreePieceView.rEM = .13;
//# sourceMappingURL=MatchThreePieceView.js.map
