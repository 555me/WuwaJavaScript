"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PrepareCountDownItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    CommonMarkItem_1 = require("../../../LevelGamePlay/Common/CommonMarkItem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    SlidingBlocksUtil_1 = require("../SlidingBlocksUtil");
class PrepareCountDownItem extends CommonMarkItem_1.CommonMarkItem {
    constructor() {
        super(...arguments), this.O_p = Vector_1.Vector.Create(), this.G_p = Vector2D_1.Vector2D.Create(), this.Ffp = Vector2D_1.Vector2D.Create(), this.F_p = 0, this.$pt = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnStart() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    async OnShowAsyncImplementImplement() {
        (this.$pt?.GetCurrentStopPromise("Up"))?.IsPending() && this.$pt?.StopCurrentSequence(!1, !0);
        var e = new CustomPromise_1.CustomPromise;
        await this.$pt?.PlaySequenceAsync("Start", e)
    }
    async OnHideAsyncImplementImplement() {
        var e;
        this.$pt && ((e = this.$pt.GetCurrentStopPromise("Start"))?.IsPending() && await e.Promise, (e = this.$pt.GetCurrentStopPromise("Up"))?.IsPending() && await e.Promise, e = new CustomPromise_1.CustomPromise, await this.$pt?.PlaySequenceAsync("Close", e))
    }
    OnTick(e) {
        var t, i, s = ModelManager_1.ModelManager.SlidingBlocksModel.GameData,
            r = s.CurTetromino;
        r && 1 === r.GetState() ? (this.N_p(!0), t = r.RemainAimTime * TimeUtil_1.TimeUtil.Millisecond, (t = Math.ceil(t)) !== this.F_p && t <= 5 && !this.$pt?.GetCurrentSequence() && (i = new CustomPromise_1.CustomPromise, this.$pt?.PlaySequenceAsync("Up", i)), this.GetText(0)?.SetText(t.toString()), this.F_p = t, this.V_p(r, this.G_p), SlidingBlocksUtil_1.SlidingBlocksUtil.GetWorldLocationByCoord(this.G_p.X, this.G_p.Y, s.OriginTransform, this.O_p), this.TargetPosition.Set(this.O_p.X, this.O_p.Y, this.O_p.Z), super.OnTick(e)) : this.N_p(!1)
    }
    ClampToEllipse(e, t) {
        return !0
    }
    V_p(e, t) {
        var i, s = e.GeometricCenterMino;
        if (s && (e.GetMinoCoordInGrid(s.Coord.X, s.Coord.Y, t), !(2 < t.Y)))
            for ([, i] of e.GetMinos()) e.GetMinoCoordInGrid(i.Coord.X, i.Coord.Y, this.Ffp), this.Ffp.X === t.X && this.Ffp.Y > t.Y && (t.Y = this.Ffp.Y)
    }
    N_p(e) {
        e ? this.IsShowOrShowing || this.Show() : this.IsHideOrHiding || this.Hide()
    }
}
exports.PrepareCountDownItem = PrepareCountDownItem;
//# sourceMappingURL=PrepareCountDownItem.js.map