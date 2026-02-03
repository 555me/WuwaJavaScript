"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpineAnimationQueue = void 0;
class SpineAnimationQueue {
    constructor(i) {
        this.Kxg = i, this.Xxg = void 0, this.Yxg = void 0, this.zxg = () => {
            var i;
            this.Yxg = void 0, this.Xxg && 0 < this.Xxg.length && (i = this.Xxg.shift(), this.Yxg = this.Kxg?.SetAnimation(i.LayerIndex, i.AnimationName, i.Loop), this.Yxg?.AnimationComplete.Add(this.zxg))
        }
    }
    PushAnimation(i, t, s) {
        this.Kxg && (this.Yxg ? (this.Xxg || (this.Xxg = []), this.Xxg?.push({
            LayerIndex: i,
            AnimationName: t,
            Loop: s
        })) : (this.Yxg = this.Kxg.SetAnimation(i, t, s), this.Yxg?.AnimationComplete.Add(this.zxg)))
    }
}
exports.SpineAnimationQueue = SpineAnimationQueue;
//# sourceMappingURL=SpineAnimationQueue.js.map