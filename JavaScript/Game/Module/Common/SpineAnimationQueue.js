"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpineAnimationQueue = void 0;
class SpineAnimationQueue {
    constructor(i) {
        this.qxg = i, this.Oxg = void 0, this.Gxg = void 0, this.Fxg = () => {
            var i;
            this.Gxg = void 0, this.Oxg && 0 < this.Oxg.length && (i = this.Oxg.shift(), this.Gxg = this.qxg?.SetAnimation(i.LayerIndex, i.AnimationName, i.Loop), this.Gxg?.AnimationComplete.Add(this.Fxg))
        }
    }
    PushAnimation(i, t, s) {
        this.qxg && (this.Gxg ? (this.Oxg || (this.Oxg = []), this.Oxg?.push({
            LayerIndex: i,
            AnimationName: t,
            Loop: s
        })) : (this.Gxg = this.qxg.SetAnimation(i, t, s), this.Gxg?.AnimationComplete.Add(this.Fxg)))
    }
}
exports.SpineAnimationQueue = SpineAnimationQueue;
//# sourceMappingURL=SpineAnimationQueue.js.map