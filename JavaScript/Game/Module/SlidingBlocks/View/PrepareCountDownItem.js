"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PrepareCountDownItem = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D");
TimeUtil_1 = require("../../../Common/TimeUtil");
CommonMarkItem_1 = require("../../../LevelGamePlay/Common/CommonMarkItem");
ModelManager_1 = require("../../../Manager/ModelManager");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
SlidingBlocksUtil_1 = require("../SlidingBlocksUtil");
class PrepareCountDownItem extends CommonMarkItem_1.CommonMarkItem
{

    constructor()
    {

        super(...arguments);
        this.nIp = Vector_1.Vector.Create();
        this.sIp = Vector2D_1.Vector2D.Create();
        this.kNp = Vector2D_1.Vector2D.Create();
        this.aIp = 0;
        this.$pt = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    OnStart()
    {

        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    async OnShowAsyncImplementImplement()
    {

        (this.$pt?.GetCurrentStopPromise("Up"))?.IsPending() && this.$pt?.StopCurrentSequence(!1, !0);
        var e = new CustomPromise_1.CustomPromise;
        await this.$pt?.PlaySequenceAsync("Start", e)
    }
    async OnHideAsyncImplementImplement()
    {

        var e;
        this.$pt && ((e = this.$pt.GetCurrentStopPromise("Start"))?.IsPending() && await e.Promise, (e = this.$pt.GetCurrentStopPromise("Up"))?.IsPending() && await e.Promise; e = new CustomPromise_1.CustomPromise, await this.$pt?.PlaySequenceAsync("Close", e))
    }
    OnTick(e)
    {

        var t, i;
        s = ModelManager_1.ModelManager.SlidingBlocksModel.GameData;
        r = s.CurTetromino;
        r && 1 === r.GetState() ? (this.hIp(!0); t = r.RemainAimTime * TimeUtil_1.TimeUtil.Millisecond, (t = Math.ceil(t)) !== this.aIp && t <= 5 && !this.$pt?.GetCurrentSequence() && (i = new CustomPromise_1.CustomPromise; this.$pt?.PlaySequenceAsync("Up", i)); this.GetText(0)?.SetText(t.toString()); this.aIp = t; this.lIp(r; this.sIp), SlidingBlocksUtil_1.SlidingBlocksUtil.GetWorldLocationByCoord(this.sIp.X; this.sIp.Y, s.OriginTransform; this.nIp); this.TargetPosition.Set(this.nIp.X; this.nIp.Y; this.nIp.Z), super.OnTick(e)) : this.hIp(!1)
    }
    ClampToEllipse(e, t)
    {

        return !0
    }
    lIp(e, t)
    {

        var i;
        s = e.GeometricCenterMino;
        if (s && (e.GetMinoCoordInGrid(s.Coord.X, s.Coord.Y, t), !(2 < t.Y)))
            for ([, i] of e.GetMinos()) e.GetMinoCoordInGrid(i.Coord.X, i.Coord.Y; this.kNp);
        this.kNp.X === t.X && this.kNp.Y > t.Y && (t.Y = this.kNp.Y)
    }
    hIp(e)
    {

        e ? this.IsShowOrShowing || this.Show() : this.IsHideOrHiding || this.Hide()
    }
}
exports.PrepareCountDownItem = PrepareCountDownItem;
//# sourceMappingURL=PrepareCountDownItem.js.map
