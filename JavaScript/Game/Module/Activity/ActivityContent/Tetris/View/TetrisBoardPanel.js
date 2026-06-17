"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TetrisBoardGridPanel = exports.TetrisBoardPanel = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../../Core/Audio/AudioSystem"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    TerisDefine_1 = require("../TerisDefine"),
    TetrisUtils_1 = require("../TetrisUtils"),
    TetrisGridPanel_1 = require("./TetrisGridPanel");
class TetrisBoardPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.NeC = new Map, this.GpC = new Set, this.YbC = new Set, this.FpC = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var t = this.GetItem(0),
            s = this.GetItem(1),
            r = [];
        for (let i = 0; i < TerisDefine_1.BOARDROWS; i++)
            for (let e = 0; e < TerisDefine_1.BOARDCOLS; e++) r.push(this.VeC(t, s, {
                R: i,
                C: e
            }));
        await Promise.all(r)
    }
    RefreshView(e, i, t = !1) {
        if (e) {
            var s, r, h = (this.FpC = e)
                .Cells,
                a = i || t;
            a && AudioSystem_1.AudioSystem.PostEvent(TerisDefine_1.TETRIS_CELL_START_EFX);
            for (let i = 0; i < TerisDefine_1.BOARDROWS; i++)
                for (let e = 0; e < TerisDefine_1.BOARDCOLS; e++) {
                    const n = this.NeC.get(TetrisUtils_1.TetrisUtils.GenPosKey(i, e)),
                        o = h[i][e];
                    o.IsOccupied ? n && (n.Refresh(o), a) && (n.HideGrid(), s = (TerisDefine_1.BOARDROWS - 1) /
                        2, r = (TerisDefine_1.BOARDCOLS - 1) / 2, s = Math.abs(i - s) + Math.abs(e - r),
                        TimerSystem_1.TimerSystem.Delay(() => {
                            n.Refresh(o), n.PlayAnim("Start")
                        }, TerisDefine_1.TETRIS_CELL_START_TIME * s)) : n && (r = TetrisUtils_1.TetrisUtils
                        .GenPosKey(i, e), this.YbC.has(r) || n.HideGrid())
                }
        }
    }
    PlayLoseRefreshAnimation(e, i) {
        var t = (this.FpC = e)
            .Cells;
        for (let i = 0; i < TerisDefine_1.BOARDROWS; i++)
            for (let e = 0; e < TerisDefine_1.BOARDCOLS; e++) {
                var s = this.NeC.get(TetrisUtils_1.TetrisUtils.GenPosKey(i, e));
                s?.RefreshWithColorId(s.ColorId)
            }
        let r = 0;
        for (let i = 0; i < TerisDefine_1.BOARDROWS; i++)
            for (let e = 0; e < TerisDefine_1.BOARDCOLS; e++) {
                var h = TetrisUtils_1.TetrisUtils.GenPosKey(i, e);
                const a = this.NeC.get(h);
                if (a) {
                    h = (i + e + 1) * TerisDefine_1.TETRIS_CELL_REMOVE_DELAY;
                    h > r && (r = h);
                    const n = t[i][e];
                    TimerSystem_1.TimerSystem.Delay(() => {
                        a.RefreshWithColorId(n.ColorId), a?.PlayAnim("Start")
                    }, h)
                }
            }
        AudioSystem_1.AudioSystem.PostEvent(TerisDefine_1.LOSE_EFX), i && TimerSystem_1.TimerSystem.Delay(i, r +
            700)
    }
    PlayPlaceAnimation(e, i) {
        for (const s of e) {
            var t = TetrisUtils_1.TetrisUtils.GenPosKey(s.Row, s.Column),
                t = this.NeC.get(t);
            t && t.PlayAnim("Up")
        }
        i && TimerSystem_1.TimerSystem.Delay(i, 500)
    }
    PlayRemoveAnimation(e, i, t, s, r) {
        const _ = new Set(t),
            l = new Set(s);
        let f = 0;
        var h = (i, t) => {
            const s = TetrisUtils_1.TetrisUtils.GenPosKey(i.Row, i.Column),
                r = this.NeC.get(s);
            if (r) {
                this.YbC.add(s), r.RefreshWithColorId(i.ColorId);
                let e = 0;
                var h, a, n = _.has(i.Row),
                    o = l.has(i.Column);
                n && o ? (h = (i.Column + 1) * TerisDefine_1.TETRIS_CELL_REMOVE_DELAY, a = (TerisDefine_1
                            .BOARDROWS - i.Row) * TerisDefine_1.TETRIS_CELL_REMOVE_DELAY, e = Math.min(h,
                        a)) : n ? e = (i.Column + 1) * TerisDefine_1.TETRIS_CELL_REMOVE_DELAY : o && (e = (
                        TerisDefine_1.BOARDROWS - i.Row) * TerisDefine_1.TETRIS_CELL_REMOVE_DELAY), e > f &&
                    (f = e), TimerSystem_1.TimerSystem.Delay(() => {
                        var e;
                        r.PlayAnim(t ? "Remove2" : "Remove"), t && (e = this.NpC(i.Row, i.Column)) && r
                            .Refresh(e), this.YbC.delete(s)
                    }, e)
            }
        };
        for (const a of e) h(a, !1);
        for (const n of i) h(n, !0);
        r && TimerSystem_1.TimerSystem.Delay(r, f + 1e3)
    }
    PlayCleanAnimation(e) {
        let t = 0;
        for (let i = 0; i < TerisDefine_1.BOARDROWS; i++)
            for (let e = 0; e < TerisDefine_1.BOARDCOLS; e++) {
                var s = TetrisUtils_1.TetrisUtils.GenPosKey(i, e);
                const r = this.NeC.get(s);
                r && ((s = (i + e + 1) * TerisDefine_1.TETRIS_CELL_REMOVE_DELAY) > t && (t = s), TimerSystem_1
                    .TimerSystem.Delay(() => {
                        r.HideGrid(), r.PlayAnim("Clean")
                    }, s))
            }
        e && TimerSystem_1.TimerSystem.Delay(e, t + 700)
    }
    ShowDragHighlight(e, i, t = [], s = []) {
        for (const o of e) {
            var r = TetrisUtils_1.TetrisUtils.GenPosKey(o.Row, o.Column),
                h = this.NeC.get(r);
            h && (this.GpC.add(r), h.ShowDragFrame(i))
        }
        const a = new Set(t),
            n = new Set(s);
        this.NeC.forEach(e => {
            var i = a.has(e.Row),
                t = n.has(e.Column);
            e.SetMaskItemActive(i || t)
        })
    }
    ClearDragHighlight() {
        for (const t of this.GpC) {
            var e, i = this.NeC.get(t);
            i && (i.HideDragFrame(), (e = this.NpC(i.Row, i.Column)) && e.IsOccupied ? i.Refresh(e) : i
                .HideGrid())
        }
        this.GpC.clear(), this.NeC.forEach(e => {
            e.SetMaskItemActive(!1)
        })
    }
    NpC(e, i) {
        if (this.FpC) return this.FpC.Cells[e][i]
    }
    GetGridPanel(e, i) {
        return this.NeC.get(TetrisUtils_1.TetrisUtils.GenPosKey(e, i))
    }
    async VeC(e, i, t) {
        var s = e.GetWidth(),
            r = e.GetHeight(),
            e = LguiUtil_1.LguiUtil.CopyItem(e, i),
            i = s / 2 + t.C * s,
            s = (e.SetAnchorOffsetX(i), -r / 2 - t.R * r),
            i = (e.SetAnchorOffsetY(s), new TetrisBoardGridPanel(t.R, t.C));
        await this.HeC(e, i), i.HideGrid(), this.NeC.set(TetrisUtils_1.TetrisUtils.GenPosKey(t.R, t.C), i)
    }
    async HeC(e, i) {
        await i.CreateThenShowByActorAsync(e.GetOwner(), e), this.NeC.set(TetrisUtils_1.TetrisUtils.GenPosKey(i
            .Row, i.Column), i)
    }
    OnBeforeDestroy() {
        this.NeC.clear()
    }
}
exports.TetrisBoardPanel = TetrisBoardPanel;
class TetrisBoardGridPanel extends TetrisGridPanel_1.TetrisGridPanel {
    constructor(e, i) {
        super(), this.Row = 0, this.Column = 0, this._Vf = void 0, this.ColorId = -1, this.p3C = new Map, this
            .$xt = e => {
                this.p3C.has(e) && this.p3C.get(e)
                    ?.()
            }, this.Row = e, this.Column = i
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UISprite],
            [9, UE.UITexture],
            [10, UE.UITexture]
        ]
    }
    OnStart() {
        this._Vf = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this._Vf
            .BindSequenceCloseEvent(this.$xt)
    }
    Refresh(e) {
        this.ColorId = e.ColorId, this.YhC(e), this.WNe(e), this.VpC(e)
    }
    RefreshWithColorId(e) {
        -1 !== e && (e = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetGemConfig(e)) && (this.GetSprite(
                0)
            ?.SetUIActive(!0), this.SetSpriteByPath(e.BgPath, this.GetSprite(0), !1), this.GetSprite(3)
            ?.SetUIActive(!0), this.SetSpriteByPath(e.IconPath, this.GetSprite(3), !1), this.GetSprite(8)
            ?.SetUIActive(!1), this.GetItem(4)
            ?.SetUIActive(!1), this.GetItem(5)
            ?.SetUIActive(!1), this.GetItem(6)
            ?.SetUIActive(!1))
    }
    VpC(e) {
        var i = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetGemConfig(e.ColorId);
        1 === e.SealState ? (this.GetItem(6)
                ?.SetUIActive(!0), this.GetItem(5)
                ?.SetUIActive(!1), this.GetSprite(3)
                ?.SetUIActive(0 !== e.GemType), this.SetTextureByPath(i.OneSealPath, this.GetTexture(10))) :
            2 === e.SealState ? (this.GetItem(5)
                ?.SetUIActive(!0), this.GetItem(6)
                ?.SetUIActive(!1), this.GetSprite(3)
                ?.SetUIActive(0 !== e.GemType), this.SetTextureByPath(i.TwoSealPath, this.GetTexture(9))) : (
                this.GetItem(6)
                ?.SetUIActive(!1), this.GetItem(5)
                ?.SetUIActive(!1))
    }
    YhC(e) {
        var i, t = this.GetSprite(3);
        t && (t.SetUIActive(!0), t.SetAlpha(1), i = ConfigManager_1.ConfigManager.ActivityTetrisConfig
            .GetGemConfig(e.ColorId), this.SetSpriteByPath(0 === e.GemType ? i.IconPath : i.GemPath, t, !1))
    }
    WNe(e) {
        this.GetSprite(0)
            ?.SetUIActive(!0), this.GetSprite(0)
            ?.SetAlpha(1);
        e = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetGemConfig(e.ColorId);
        this.SetSpriteByPath(e.BgPath, this.GetSprite(0), !1)
    }
    ShowDragFrame(e) {
        this.GetSprite(0)
            ?.SetUIActive(!1), this.GetSprite(8)
            ?.SetUIActive(!1), this.GetSprite(3)
            ?.SetUIActive(!1), this.GetItem(4)
            ?.SetUIActive(!1);
        var i = this.GetSprite(1);
        i && ((e = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetGemConfig(e)) && this.SetSpriteByPath(e
            .FramePath, i, !1), i.SetUIActive(!0))
    }
    HideDragFrame() {
        var e = this.GetSprite(1);
        e && e.SetUIActive(!1)
    }
    SetMaskItemActive(e) {
        e && -1 !== this.ColorId ? (e = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetGemConfig(this
                    .ColorId), this.SetSpriteByPath(e.BgPath, this.GetSprite(8), !1), this.GetSprite(8)
                ?.SetUIActive(!0)) : this.GetSprite(8)
            ?.SetUIActive(!1)
    }
    HideGrid() {
        this.GetSprite(0)
            ?.SetUIActive(!1), this.GetSprite(8)
            ?.SetUIActive(!1), this.GetSprite(3)
            ?.SetUIActive(!1), this.GetSprite(1)
            ?.SetUIActive(!1), this.GetItem(4)
            ?.SetUIActive(!1), this.ColorId = -1
    }
    PlayAnim(e, i) {
        this._Vf.GetCurrentSequence() === e ? this._Vf.ReplaySequenceByKey(e) : (this._Vf.StopPlayingSequence(!
            1, !0), this._Vf.PlayLevelSequenceByName(e, !1)), i && this.p3C.set(e, i)
    }
    PlayLevelSequenceByName(e) {
        this._Vf.PlayLevelSequenceByName(e)
    }
    StopPlayingSequence(e) {
        this._Vf.GetCurrentSequence() === e && this._Vf.StopPlayingSequence(!1, !0)
    }
    OnBeforeDestroy() {
        this._Vf?.Clear(), this._Vf = void 0, this.p3C.clear()
    }
}
exports.TetrisBoardGridPanel = TetrisBoardGridPanel;
//# sourceMappingURL=TetrisBoardPanel.js.map
