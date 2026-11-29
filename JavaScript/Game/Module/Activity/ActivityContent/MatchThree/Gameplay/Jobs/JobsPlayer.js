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
        this.eCM = (s, t) => s.ExecutionOrder - t.ExecutionOrder;
        this.tCM = [];
        this.acS = void 0;
        this.Muted = !1
    }
    BindPresenter(s)
    {
        this.acS = s
    }
    async RunAsync(t)
    {
        if (this.acS && !this.Muted && 0 !== t.length)
        {
            t.sort(this.eCM);
            let s = 0;
            for (; s < t.length;)
            {
                var i = t[s].ExecutionOrder;
                for (this.tCM.length = 0; s < t.length && t[s].ExecutionOrder === i;) this.tCM.push(t[s].ExecuteAsync(this.acS)), s++;
                await Promise.all(this.tCM)
            }
        }
    }
}
exports.JobsPlayer = JobsPlayer;
//# sourceMappingURL=JobsPlayer.js.map
