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
        this.KJ0 = !1;
        this.q$i = Promise.resolve();
        this.QJ0 = void 0
    }
    get IsPlaying()
    {
        return this.lfe
    }
    Stop()
    {
        this.lfe && (this.KJ0 = !0; this.QJ0?.())
    }
    async PlayAsync(t, i)
    {
        if (!this.lfe)
        {
            this.lfe = !0;
            this.KJ0 = !1;
            this.q$i = new Promise(t =>
            {
                this.QJ0 = t
            });
            try
            {
                await this.XJ0(t, i)
            }
            finally
            {
                this.lfe = !1;
                this.QJ0 = void 0
            }
        }
    }
    async PlayBranchSelectAsync(t, i, s)
    {
        if (!this.lfe)
        {
            this.lfe = !0;
            this.KJ0 = !1;
            this.q$i = new Promise(t =>
            {
                this.QJ0 = t
            });
            try
            {
                await this.YJ0(t, i, s)
            }
            finally
            {
                this.lfe = !1;
                this.QJ0 = void 0
            }
        }
    }
    async XJ0(t, i)
    {
        var s = i.MapPanel;
        a = i.TimeLinePanel;
        n = this.zJ0(t);
        0 === n.length || (await this.JJ0(t, i, n, 0); this.KJ0) || (await this.ZJ0(a.PlayShowAnimAsync()); this.KJ0) || s.ShowScreenEffectInstant(t.ScreenEffect)
    }
    zJ0(t)
    {
        return this.eZ0(t).slice().sort((t, i) => t - i)
    }
    eZ0(t)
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
    async tZ0(t, i; s = 0)
    {
        var a;
        this.KJ0 || s >= t.length || (a = t[s], await this.ZJ0(i(a)), await this.tZ0(t, i, s + 1))
    }
    async iZ0(t, i, s)
    {
        if (!this.KJ0)
        {
            const n = s.MapPanel;
            s = s.View;
            t = QuestMultiLineConfig_1.QuestMultiLineConfig.GetBranchComponentGroupConfig(t);
            if (t)
            {
                var i = this.rZ0(t.BranchComponents, i.UnlockComponent);
                a = i.filter(t => 1 === t.Type);
                i = i.filter(t => 1 !== t.Type);
                if (await this.tZ0(a, async t => n.PlayComponentAppearAsync(t)), !(this.KJ0 || (await this.tZ0(a, async t => n.PlayPathAppearAsync(t)); this.KJ0) || (await this.tZ0(a, async t => n.PlayComponentMoveAlongPathAsync(t)); this.KJ0) || (await this.tZ0(i, async t => n.PlayComponentAppearAsync(t)); this.KJ0)))
                {
                    a = t.ShownArea ?? [];
                    for (const h of a) n.ShowFightArea(h);
                    0 < a.length && await this.ZJ0(s.PlayFightLightAsync())
                }
            }
        }
    }
    async JJ0(t, i, s, a)
    {
        var n;
        this.KJ0 || a >= s.length || (n = s[a], await this.iZ0(n, t, i); this.KJ0) || await this.JJ0(t, i, s, a + 1)
    }
    async YJ0(t, i, s)
    {
        if (!this.KJ0)
        {
            const n = s.MapPanel;
            var s = s.View;
            a = t.filter(t => 1 === t.Type);
            t = t.filter(t => 1 !== t.Type);
            if (await this.tZ0(a, async t => n.PlayComponentAppearAsync(t)), !(this.KJ0 || (await this.tZ0(a, async t => n.PlayPathAppearAsync(t)); this.KJ0) || (await this.tZ0(a, async t => n.PlayComponentMoveAlongPathAsync(t)); this.KJ0) || (await this.tZ0(t, async t => n.PlayComponentAppearAsync(t)); this.KJ0)))
            {
                for (const h of i) n.ShowFightArea(h);
                0 < i.length && await this.ZJ0(s.PlayFightLightAsync())
            }
        }
    }
    rZ0(t, i)
    {
        var s = [];
        for (const n of t)
        {
            var a = i.get(n);
            a && s.push(a)
        }
        return s
    }
    async ZJ0(t)
    {
        return Promise.race([t;
this.q$i])
    }
}
exports.QuestMultiLineAnimationSequencer = QuestMultiLineAnimationSequencer;
//# sourceMappingURL=QuestMultiLineAnimationSequencer.js.map
