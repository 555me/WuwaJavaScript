"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpineAnimationQueue = void 0;
class SpineAnimationQueue
{

    constructor(i)
    {

        this.Oxg = i;
        this.Gxg = void 0;
        this.Fxg = void 0;
        this.Nxg = () =>
        {

            var i;
            this.Fxg = void 0;
            this.Gxg && 0 < this.Gxg.length && (i = this.Gxg.shift(); this.Fxg = this.Oxg?.SetAnimation(i.LayerIndex, i.AnimationName, i.Loop); this.Fxg?.AnimationComplete.Add(this.Nxg))
        }
    }
    PushAnimation(i, t, s)
    {

        this.Oxg && (this.Fxg ? (this.Gxg || (this.Gxg = []); this.Gxg?.push(
        {

            LayerIndex: i,
            AnimationName: t,
            Loop: s
        })) : (this.Fxg = this.Oxg.SetAnimation(i, t, s); this.Fxg?.AnimationComplete.Add(this.Nxg)))
    }
}
exports.SpineAnimationQueue = SpineAnimationQueue;
//# sourceMappingURL=SpineAnimationQueue.js.map
