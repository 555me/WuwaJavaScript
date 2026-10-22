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
        this.ziM = (s, t) => s.ExecutionOrder - t.ExecutionOrder;
        this.JiM = [];
        this.WlS = void 0;
        this.Muted = !1
    }
    BindPresenter(s)
    {
        this.WlS = s
    }
    async RunAsync(t)
    {
        if (this.WlS && !this.Muted && 0 !== t.length)
        {
            t.sort(this.ziM);
            let s = 0;
            for (; s < t.length;)
            {
                var i = t[s].ExecutionOrder;
                for (this.JiM.length = 0; s < t.length && t[s].ExecutionOrder === i;) this.JiM.push(t[s].ExecuteAsync(this.WlS)), s++;
                await Promise.all(this.JiM)
            }
        }
    }
}
exports.JobsPlayer = JobsPlayer;
//# sourceMappingURL=JobsPlayer.js.map
