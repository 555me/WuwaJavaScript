"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.JobsPlayer = void 0;
class JobsPlayer
{
    constructor()
    {
        this.T5S = (s, t) => s.ExecutionOrder - t.ExecutionOrder;
        this.R5S = [];
        this.pZy = void 0;
        this.Muted = !1
    }
    BindPresenter(s)
    {
        this.pZy = s
    }
    async RunAsync(t)
    {
        if (this.pZy && !this.Muted && 0 !== t.length)
        {
            t.sort(this.T5S);
            let s = 0;
            for (; s < t.length;)
            {
                var i = t[s].ExecutionOrder;
                for (this.R5S.length = 0; s < t.length && t[s].ExecutionOrder === i;) this.R5S.push(t[s].ExecuteAsync(this.pZy)), s++;
                await Promise.all(this.R5S)
            }
        }
    }
}
exports.JobsPlayer = JobsPlayer;
//# sourceMappingURL=JobsPlayer.js.map
