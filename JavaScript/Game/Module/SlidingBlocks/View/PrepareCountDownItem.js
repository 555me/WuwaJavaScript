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
        super(...arguments), this.rRp = Vector_1.Vector.Create(), this.oRp = Vector2D_1.Vector2D.Create(), this
            .g9p = Vector2D_1.Vector2D.Create(), this.nRp = 0, this.$pt = void 0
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
        (this.$pt?.GetCurrentStopPromise("Up"))
        ?.IsPending() && this.$pt?.StopCurrentSequence(!1, !0);
        var e = new CustomPromise_1.CustomPromise;
        await this.$pt?.PlaySequenceAsync("Start", e)
    }
    async OnHideAsyncImplementImplement() {
        var e;
        this.$pt && ((e = this.$pt.GetCurrentStopPromise("Start"))
            ?.IsPending() && await e.Promise, (e = this.$pt.GetCurrentStopPromise("Up"))
            ?.IsPending() && await e.Promise, e = new CustomPromise_1.CustomPromise, await this.$pt
            ?.PlaySequenceAsync("Close", e))
    }
    OnTick(e) {
        var t, i, s = ModelManager_1.ModelManager.SlidingBlocksModel.GameData,
            r = s.CurTetromino;
        r && 1 === r.GetState() ? (this.sRp(!0), t = r.RemainAimTime * TimeUtil_1.TimeUtil.Millisecond, (t =
                Math.ceil(t)) !== this.nRp && t <= 5 && !this.$pt?.GetCurrentSequence() && (i =
                new CustomPromise_1.CustomPromise, this.$pt?.PlaySequenceAsync("Up", i)), this.GetText(0)
            ?.SetText(t.toString()), this.nRp = t, this.aRp(r, this.oRp), SlidingBlocksUtil_1
            .SlidingBlocksUtil.GetWorldLocationByCoord(this.oRp.X, this.oRp.Y, s.OriginTransform, this.rRp),
            this.TargetPosition.Set(this.rRp.X, this.rRp.Y, this.rRp.Z), super.OnTick(e)) : this.sRp(!1)
    }
    ClampToEllipse(e, t) {
        return !0
    }
    aRp(e, t) {
        var i, s = e.GeometricCenterMino;
        if (s && (e.GetMinoCoordInGrid(s.Coord.X, s.Coord.Y, t), !(2 < t.Y)))
            for ([, i] of e.GetMinos()) e.GetMinoCoordInGrid(i.Coord.X, i.Coord.Y, this.g9p), this.g9p.X === t
                .X && this.g9p.Y > t.Y && (t.Y = this.g9p.Y)
    }
    sRp(e) {
        e ? this.IsShowOrShowing || this.Show() : this.IsHideOrHiding || this.Hide()
    }
}
exports.PrepareCountDownItem = PrepareCountDownItem;
//# sourceMappingURL=PrepareCountDownItem.js.map
