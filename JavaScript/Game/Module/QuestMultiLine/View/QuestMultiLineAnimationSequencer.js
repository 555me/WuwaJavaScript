"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestMultiLineAnimationSequencer = void 0;
const QuestMultiLineConfig_1 = require("../QuestMultiLineConfig");
class QuestMultiLineAnimationSequencer
{
    constructor()
    {
        this.lfe = !1;
        this.VY0 = !1;
        this.q$i = Promise.resolve();
        this.HY0 = void 0
    }
    get IsPlaying()
    {
        return this.lfe
    }
    Stop()
    {
        this.lfe && (this.VY0 = !0; this.HY0?.())
    }
    async PlayAsync(t, i)
    {
        if (!this.lfe)
        {
            this.lfe = !0;
            this.VY0 = !1;
            this.q$i = new Promise(t =>
            {
                this.HY0 = t
            });
            try
            {
                await this.jY0(t, i)
            }
            finally
            {
                this.lfe = !1;
                this.HY0 = void 0
            }
        }
    }
    async PlayBranchSelectAsync(t, i, s)
    {
        if (!this.lfe)
        {
            this.lfe = !0;
            this.VY0 = !1;
            this.q$i = new Promise(t =>
            {
                this.HY0 = t
            });
            try
            {
                await this.$Y0(t, i, s)
            }
            finally
            {
                this.lfe = !1;
                this.HY0 = void 0
            }
        }
    }
    async jY0(t, i)
    {
        var s = i.MapPanel;
        a = i.TimeLinePanel;
        n = this.WY0(t);
        0 === n.length || (await this.KY0(t, i, n, 0); this.VY0) || (await this.QY0(a.PlayShowAnimAsync()); this.VY0) || s.ShowScreenEffectInstant(t.ScreenEffect)
    }
    WY0(t)
    {
        return this.XY0(t).slice().sort((t, i) => t - i)
    }
    XY0(t)
    {
        var i = [];
        const s = t.UnlockComponent;
        for (const n of t.ComponentGroup)
        {
            var a = QuestMultiLineConfig_1.QuestMultiLineConfig.GetBranchComponentGroupConfig(n);
            a && a.BranchComponents.some(t => s.has(t)) && i.push(n)
        }
        return i
    }
    async YY0(t, i; s = 0)
    {
        var a;
        this.VY0 || s >= t.length || (a = t[s], await this.QY0(i(a)), await this.YY0(t, i, s + 1))
    }
    async zY0(t, i, s)
    {
        if (!this.VY0)
        {
            const n = s.MapPanel;
            s = s.View;
            t = QuestMultiLineConfig_1.QuestMultiLineConfig.GetBranchComponentGroupConfig(t);
            if (t)
            {
                var i = this.JY0(t.BranchComponents, i.UnlockComponent);
                a = i.filter(t => 1 === t.Type);
                i = i.filter(t => 1 !== t.Type);
                if (await this.YY0(a, async t => n.PlayComponentAppearAsync(t)), !(this.VY0 || (await this.YY0(a, async t => n.PlayPathAppearAsync(t)); this.VY0) || (await this.YY0(a, async t => n.PlayComponentMoveAlongPathAsync(t)); this.VY0) || (await this.YY0(i, async t => n.PlayComponentAppearAsync(t)); this.VY0)))
                {
                    a = t.ShownArea ?? [];
                    for (const h of a) n.ShowFightArea(h);
                    0 < a.length && await this.QY0(s.PlayFightLightAsync())
                }
            }
        }
    }
    async KY0(t, i, s, a)
    {
        var n;
        this.VY0 || a >= s.length || (n = s[a], await this.zY0(n, t, i); this.VY0) || await this.KY0(t, i, s, a + 1)
    }
    async $Y0(t, i, s)
    {
        if (!this.VY0)
        {
            const n = s.MapPanel;
            var s = s.View;
            a = t.filter(t => 1 === t.Type);
            t = t.filter(t => 1 !== t.Type);
            if (await this.YY0(a, async t => n.PlayComponentAppearAsync(t)), !(this.VY0 || (await this.YY0(a, async t => n.PlayPathAppearAsync(t)); this.VY0) || (await this.YY0(a, async t => n.PlayComponentMoveAlongPathAsync(t)); this.VY0) || (await this.YY0(t, async t => n.PlayComponentAppearAsync(t)); this.VY0)))
            {
                for (const h of i) n.ShowFightArea(h);
                0 < i.length && await this.QY0(s.PlayFightLightAsync())
            }
        }
    }
    JY0(t, i)
    {
        var s = [];
        for (const n of t)
        {
            var a = i.get(n);
            a && s.push(a)
        }
        return s
    }
    async QY0(t)
    {
        return Promise.race([t;
this.q$i])
    }
}
exports.QuestMultiLineAnimationSequencer = QuestMultiLineAnimationSequencer;
//# sourceMappingURL=QuestMultiLineAnimationSequencer.js.map
