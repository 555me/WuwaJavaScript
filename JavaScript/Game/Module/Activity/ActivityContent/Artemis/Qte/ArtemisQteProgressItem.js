"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ArtemisQteProgressItem = void 0;
const UE = require("ue"),
    CommonDefine_1 = require("../../../../../../Core/Define/CommonDefine"),
    Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ArtemisQteDefine_1 = require("./ArtemisQteDefine"),
    ArtemisQteRingBgSingleItem_1 = require("./ArtemisQteRingBgSingleItem"),
    ArtemisQteRingSingleItem_1 = require("./ArtemisQteRingSingleItem"),
    MIN_ANIM_TIME = 100,
    PROGRESS_START_ANGLE = -53,
    PROGRESS_END_ANGLE = 0,
    PAUSE_TIME = 0,
    YAW_MAX_ANGLE = 2 * ArtemisQteDefine_1.QTE_RING_ANGLE;
class ArtemisQteProgressItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.GamePlayId = 0, this.GameInfo = void 0, this.RingInfo = void 0, this.cce =
            Rotator_1.Rotator.Create(), this.oVf = Rotator_1.Rotator.Create(), this.hc_ = Rotator_1.Rotator
            .Create(), this.cc_ = !1, this.Vbn = 0, this.uc_ = 0, this.K1t = 0, this.XZh = 0, this.YZh = 0, this
            .RotateMode = 0, this.PeriodAlphaTotalTime = 0, this.PeriodAlphaCurrentTime = 0, this.y7_ = new Map,
            this.Qfl = new Map, this.jfl = [], this.kzf = void 0, this.qzf = void 0, this.nVf = []
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetItem(3)
            .SetUIActive(!1)
    }
    OnBeforeDestroy() {
        this.nVf.length = 0, this.y7_.clear(), this.Qfl.clear(), this.jfl.length = 0
    }
    Init(t, i) {
        this.GameInfo = i, this.RingInfo = this.GameInfo.GetRingInfo(), this.GamePlayId = t;
        i = ConfigManager_1.ConfigManager.ArtemisActivityConfig?.GetArtemisQteConfigById(this.GamePlayId), this
            .K1t = Math.max(i.HitColdTime, MIN_ANIM_TIME), t = i.HiddenInterval[0], t = 2 * t + i
            .HiddenInterval[1];
        0 < t && (this.PeriodAlphaTotalTime = t)
    }
    InitRing() {
        this.RingInfo.ClearValidAreas(), this.SpawnBgArea(), this?.InitAllQteAreas();
        var t = this.GameInfo.CursorSpeed,
            i = this.GameInfo.RingSpeed;
        0 < t && 0 < i || (this.RotateMode = 0 < t ? 0 : 1)
    }
    OnTick(t) {
        var i = this.dc_();
        this.mc_(i, t), this.Nqe(i), this.gsi(t)
    }
    gsi(t) {
        if (!this.GameInfo.IsGamePause()) {
            var i = this.GameInfo.CursorSpeed,
                e = this.GameInfo.RingSpeed,
                i = 0 === this.RotateMode ? i : e,
                e = 0 === this.RingInfo?.ArrowDirection ? -1 : 1,
                s = t / CommonDefine_1.MILLIONSECOND_PER_SECOND,
                h = (this.cce.Yaw = this.Gt_(e, i, s), this.GetItem(7));
            switch (this.RotateMode) {
                case 0:
                    h?.SetUIRelativeRotation(this.cce.ToUeRotator()), this.RingInfo.CurrentArrowStayCellIndex =
                        this.Ft_();
                    break;
                case 1:
                    this.nVf.forEach(t => {
                        t = t?.GetRootItem();
                        t?.IsUIActiveSelf() && t.SetUIRelativeRotation(this.cce.ToUeRotator())
                    });
                    for (const a of this.RingInfo.GetQteAreas()
                            .keys()) this.GetQteAreaTexture(a)
                        .SetUIRelativeRotation(this.cce.ToUeRotator());
                    for (const n of this.RingInfo.GetPerfectAreas()
                            .keys()) this.GetPerfectAreaTexture(n)
                        .SetUIRelativeRotation(this.cce.ToUeRotator());
                    this.RingInfo.CurrentArrowStayCellIndex = ArtemisQteDefine_1.QTE_RINGCELLCOUNT - this
                    .Ft_() + 1
            }
            if (0 < this.PeriodAlphaTotalTime) {
                var r = this.Nt_(this.PeriodAlphaCurrentTime);
                for (const o of this.RingInfo.GetQteAreas()
                        .keys()) this.GetQteAreaTexture(o)
                    .SetAlpha(r);
                for (const _ of this.RingInfo.GetPerfectAreas()
                        .keys()) this.GetPerfectAreaTexture(_)
                    .SetAlpha(r);
                this.PeriodAlphaCurrentTime += t, this.PeriodAlphaCurrentTime >= this.PeriodAlphaTotalTime && (
                    this.PeriodAlphaCurrentTime = 0)
            }
        }
    }
    Nt_(t) {
        var i = ConfigManager_1.ConfigManager.ArtemisActivityConfig?.GetArtemisQteConfigById(this.GamePlayId),
            e = i.HiddenInterval[0],
            s = i.HiddenInterval[1],
            i = i.HiddenInterval[2],
            h = (s - i) / 2;
        return t < e ? 1 : t < e + h ? 1 - (t - e) / h : t < e + h + i ? 0 : t < e + s ? (t - e - h - i) / h : 1
    }
    Ft_() {
        var t = Math.abs(this.cce.Yaw) % ArtemisQteDefine_1.QTE_RING_ANGLE;
        return Math.floor(t / ArtemisQteDefine_1.QTE_SINGLECELL_ANGLE) + 1
    }
    Gt_(t, i, e) {
        let s = this.cce.Yaw;
        return this.RingInfo?.IsWholeRing ? s += t * (i * e) : ((s += t * (i * e)) < this.YZh && (s = this.YZh +
                1, this.RingInfo.OnArrowDirectionReverse()), s > this.XZh && (s = this.XZh, this.RingInfo
                .OnArrowDirectionReverse())), 0 < s && (s -= ArtemisQteDefine_1.QTE_RING_ANGLE), s %
            YAW_MAX_ANGLE
    }
    OnAreaClick(t, i) {
        switch (t) {
            case 0:
                this.kzf = void 0, this.PlayAnim("Miss");
                break;
            case 1:
                this.PeriodAlphaCurrentTime = 0, this.kzf = void 0, this.qzf = "Success", this
                    .StopTargetPlayingSequence("Perfect"), this.StopTargetPlayingSequence("Perfect_Light"), i &&
                    this.AnyTargetPlayAnim(t, "Success", i.ContinuousIndex, !0);
                break;
            case 2:
                this.PeriodAlphaCurrentTime = 0, this.kzf = "Perfect", this.qzf = "Perfect_Light", this
                    .PlayAnim("Perfect"), i && this.AnyTargetPlayAnim(t, "Perfect_Light", i.ContinuousIndex, !1)
        }
    }
    PlayAnim(t) {
        for (const i of this.y7_.values()) i?.PlayAnim(t);
        for (const e of this.Qfl.values()) e?.PlayAnim(t)
    }
    StopTargetPlayingSequence(t) {
        for (const i of this.y7_.values()) i?.StopPlayingSequence(t);
        for (const e of this.Qfl.values()) e?.StopPlayingSequence(t)
    }
    AnyTargetPlayAnim(t, i, e, s) {
        if (2 === t)
            for (const h of this.Qfl) {
                if (!(1 < this.Qfl.size)) return void this.Nug(h[1], i, s);
                if (h[0] !== e) return void this.Nug(h[1], i, s)
            } else
                for (const r of this.y7_) {
                    if (!(1 < this.y7_.size)) return void this.Nug(r[1], i, s);
                    if (r[0] !== e) return void this.Nug(r[1], i, s)
                }
    }
    Nug(t, i, e) {
        t && (e ? t.PlayAnim(i) : t.PlayLevelSequenceByName(i))
    }
    Ozf(t, i) {
        t = (2 === t ? this.Qfl : this.y7_)
            .get(i);
        t && (this.kzf && t.PlayAnim(this.kzf), this.qzf) && (t.PlayLevelSequenceByName(this.qzf), this.qzf =
            void 0)
    }
    Nqe(t) {
        var i = Math.ceil(100 * t);
        this.GetText(5)
            .SetText(i + "%"), this.oVf.Yaw = MathUtils_1.MathUtils.Lerp(PROGRESS_START_ANGLE,
                PROGRESS_END_ANGLE, t), this.GetItem(6)
            ?.SetUIRelativeRotation(this.oVf.ToUeRotator())
    }
    mc_(t, i) {
        let e = t;
        this.cc_ && (this.Vbn += i, e = PAUSE_TIME < this.Vbn && this.Vbn <= PAUSE_TIME + this.K1t ? (i = (this
            .Vbn - PAUSE_TIME) / this.K1t, MathUtils_1.MathUtils.Lerp(this.uc_, t, i)) : (this.cc_ = !1,
            t)), this.hc_.Yaw = MathUtils_1.MathUtils.Lerp(PROGRESS_START_ANGLE, PROGRESS_END_ANGLE, e)
    }
    OnArrowStayAreaUpdate(t) {
        var i = this.GameInfo.GetRingInfo()
            .GetValidAreas();
        if (!(t < 0 || t >= i.length)) {
            i = i[t];
            switch (this.XZh = -Math.max(i.StartCellIndex - 1, 0) * ArtemisQteDefine_1.QTE_SINGLECELL_ANGLE,
                this.YZh = -i.EndCellIndex * ArtemisQteDefine_1.QTE_SINGLECELL_ANGLE, this.YZh >= this.XZh && (
                    this.YZh -= 360), i.ArrowDirection) {
                case 0:
                    this.cce.Yaw = this.XZh;
                    break;
                case 1:
                    this.cce.Yaw = this.YZh
            }
            this.GetItem(7)
                ?.SetUIRelativeRotation(this.cce.ToUeRotator())
        }
    }
    dc_() {
        var t = this.GameInfo.CurrentScore,
            i = (ConfigManager_1.ConfigManager.ArtemisActivityConfig?.GetArtemisQteConfigById(this.GamePlayId))
            .MaxScore;
        return MathUtils_1.MathUtils.Clamp(t / i, 0, 1)
    }
    StartAnimProgress() {
        this.uc_ = this.dc_(), this.Vbn = 0, this.cc_ = !0
    }
    EnterNextRound() {
        this.uc_ = 0
    }
    Yt_(t) {
        let i = 3;
        return i = 2 === t.length ? this.rvl(t[0], t[1]) : i
    }
    rvl(t, i) {
        return Math.min(i, Math.floor(MathUtils_1.MathUtils.GetRandomRange(t, i + 1)))
    }
    ResetArea(t, i) {
        switch (i) {
            case 1:
                this.RingInfo.RemoveQteArea(t);
                var e = this.y7_.get(t);
                e && (e.SetUiActive(!1), this.jfl.push(e), this.y7_.delete(t));
                break;
            case 2:
                this.RingInfo.RemovePerfectArea(t);
                e = this.Qfl.get(t);
                e && (e.SetUiActive(!1), this.jfl.push(e), this.Qfl.delete(t))
        }
    }
    ResetAreaInLink(t, i) {
        switch (i) {
            case 1:
                this.ResetArea(t, 1), this.Qfl.has(t) && this.ResetArea(t, 2);
                break;
            case 2:
                this.ResetArea(t, 2), this.ResetArea(t, 1)
        }
    }
    ResetAllArea() {
        for (const t of this.y7_.keys()) this.ResetArea(t, 1);
        for (const i of this.Qfl.keys()) this.ResetArea(i, 2)
    }
    async zt_(t, i, e, s) {
        let h = this.jfl.pop();
        h || (h = new ArtemisQteRingSingleItem_1.ArtemisQteRingSingleItem, n = this.GetItem(3), n = LguiUtil_1
            .LguiUtil.CopyItem(n, this.GetItem(8)), await h.CreateByActorAsync(n.GetOwner()));
        var r = (0, ArtemisQteDefine_1.fixedCellIndex)(e),
            a = (0, ArtemisQteDefine_1.fixedCellIndex)(r + s - 1),
            n = (r - 1) * ArtemisQteDefine_1.QTE_SINGLECELL_ANGLE;
        switch (h.InitItem(), h.SetRotation(-n), h.SetFill(s / ArtemisQteDefine_1.QTE_RINGCELLCOUNT), h.SetType(
                i), i) {
            case 1:
                this.RingInfo.AddQteArea(t, r, a), this.y7_.set(t, h);
                break;
            case 2:
                this.RingInfo.AddPerfectArea(t, r, a), this.Qfl.set(t, h), h.GetRootItem()
                    .SetAsLastHierarchy()
        }
        h.SetUiActive(!0)
    }
    async S7_(i, e, s) {
        await this.zt_(i, 1, e, s), this.Ozf(1, i);
        var h = ConfigManager_1.ConfigManager.ArtemisActivityConfig?.GetArtemisQteConfigById(this.GamePlayId);
        if (this.rvl(0, 100) <= this.GameInfo.PerfectAppearRate) {
            var s = Math.min(s, h.PerfectSize),
                h = e,
                r = (e + s) % ArtemisQteDefine_1.QTE_RINGCELLCOUNT;
            let t = e;
            t = h <= r ? this.rvl(h, r - s + 1) : this.rvl(h, h + s - 1 - s + 1) % ArtemisQteDefine_1
                .QTE_RINGCELLCOUNT, await this.zt_(i, 2, t, s), this.Ozf(2, i)
        }
    }
    SpawnAreaAtValidArea(t, i) {
        var e = i.StartCellIndex,
            i = i.EndCellIndex,
            s = ConfigManager_1.ConfigManager.ArtemisActivityConfig?.GetArtemisQteConfigById(this.GamePlayId),
            h = (0, ArtemisQteDefine_1.calculateCellSize)(e, i),
            s = this.Yt_(s.RandomArea);
        h <= s ? this.S7_(t, e, h) : e <= i ? (i = this.rvl(e, i - s + 1), this.S7_(t, i, s)) : (i = this.rvl(e,
            e + h - 1 - s + 1) % ArtemisQteDefine_1.QTE_RINGCELLCOUNT, this.S7_(t, i, s))
    }
    Jt_() {
        var t = this.RingInfo.GetQteAreas()
            .get(0)
            ?.StartCellIndex ?? 0,
            i = ConfigManager_1.ConfigManager.ArtemisActivityConfig?.GetArtemisQteConfigById(this.GamePlayId),
            e = (this.ResetAllArea(), ArtemisQteDefine_1.QTE_RINGCELLCOUNT / i.MultiBoxGroup);
        if (Number.isInteger(e)) {
            var s, h = i.MultiBoxGroup,
                r = this.rvl(1, ArtemisQteDefine_1.QTE_RINGCELLCOUNT);
            if (1 === h && t) s = this.Yt_(i.RandomArea), t = (t + ArtemisQteDefine_1.QTE_RINGCELLCOUNT / 2) %
                ArtemisQteDefine_1.QTE_RINGCELLCOUNT, this.S7_(0, t, s);
            else
                for (let t = 0; t < h; t++) {
                    var a = this.Yt_(i.RandomArea),
                        n = t * e + r + 1;
                    this.S7_(t, n, a)
                }
        }
    }
    Zt_() {
        this.ResetAllArea();
        var i = this.RingInfo?.GetValidAreas();
        if (i)
            for (let t = 0; t < i.length; t++) this.SpawnAreaAtValidArea(t, i[t])
    }
    InitAllQteAreas() {
        this.RingInfo?.IsWholeRing ? this.Jt_() : this.Zt_()
    }
    SpawnContinuousArea(t, i = 1) {
        if (this.RingInfo?.IsWholeRing) switch ((ConfigManager_1.ConfigManager.ArtemisActivityConfig
                ?.GetArtemisQteConfigById(this.GamePlayId))
            .RefreshType) {
            case 0:
                break;
            case 1:
                this.Jt_();
                break;
            case 2:
                this.ResetAreaInLink(t, i), 0 === this.RingInfo.GetQteAreas()
                    .size && this.Jt_()
        } else {
            var e = this.RingInfo.GetValidAreas();
            this.ResetAreaInLink(t, i), this.SpawnAreaAtValidArea(t, e[t])
        }
    }
    GetQteAreaTexture(t) {
        return this.y7_.get(t)
            .GetRootItem()
    }
    GetPerfectAreaTexture(t) {
        return this.Qfl.get(t)
            .GetRootItem()
    }
    async SpawnBgArea() {
        const e = this.GetItem(3);
        if (this.RingInfo.IsWholeRing) await (h = new ArtemisQteRingBgSingleItem_1.ArtemisQteRingBgSingleItem(1,
                ArtemisQteDefine_1.QTE_RINGCELLCOUNT, !0))
            .CreateThenShowByActorAsync(e.GetOwner()), this.nVf.push(h), h?.SetType(0), this.RingInfo
            .AddValidArea(1, ArtemisQteDefine_1.QTE_RINGCELLCOUNT);
        else {
            var i, s = [];
            for (const o of (ConfigManager_1.ConfigManager.ArtemisActivityConfig?.GetArtemisQteConfigById(this
                        .GamePlayId))
                    .InvalidArea) Array.isArray(o) ? (i = o) && s.push([i[0], i[1]]) : (i = o) && s.push([i
                .ArrayInt[0], i.ArrayInt[1]
            ]);
            s.sort((t, i) => t[0] - i[0]);
            var h = s[s.length - 1][1];
            let t = (0, ArtemisQteDefine_1.fixedCellIndex)(h + 1);
            for (const _ of s) {
                var r = _[0],
                    a = _[1];
                this.RingInfo.AddValidArea(t, (0, ArtemisQteDefine_1.fixedCellIndex)(r - 1)), t = (0,
                    ArtemisQteDefine_1.fixedCellIndex)(a + 1)
            }
            h = this.RingInfo.GetValidAreas();
            const n = [];
            h.forEach(t => {
                var i = t.StartCellIndex,
                    t = t.EndCellIndex,
                    i = new ArtemisQteRingBgSingleItem_1.ArtemisQteRingBgSingleItem(i, t, !1),
                    t = LguiUtil_1.LguiUtil.CopyItem(e, this.GetItem(8));
                n.push(i.CreateThenShowByActorAsync(t.GetOwner())), this.nVf.push(i)
            }), await Promise.all(n)
        }
    }
    SetCurrentPlayingSequenceName(t) {
        this.kzf = t
    }
}
exports.ArtemisQteProgressItem = ArtemisQteProgressItem;
//# sourceMappingURL=ArtemisQteProgressItem.js.map
