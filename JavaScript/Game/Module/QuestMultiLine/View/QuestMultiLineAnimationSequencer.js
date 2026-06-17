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
        this.eY0 = !1;
        this.q$i = Promise.resolve();
        this.tY0 = void 0
    }
    get IsPlaying()
    {
        return this.lfe
    }
    Stop()
    {
        this.lfe && (this.eY0 = !0; this.tY0?.())
    }
    async PlayAsync(t, i)
    {
        if (!this.lfe)
        {
            this.lfe = !0;
            this.eY0 = !1;
            this.q$i = new Promise(t =>
            {
                this.tY0 = t
            });
            try
            {
                await this.iY0(t, i)
            }
            finally
            {
                this.lfe = !1;
                this.tY0 = void 0
            }
        }
    }
    async PlayBranchSelectAsync(t, i, s)
    {
        if (!this.lfe)
        {
            this.lfe = !0;
            this.eY0 = !1;
            this.q$i = new Promise(t =>
            {
                this.tY0 = t
            });
            try
            {
                await this.rY0(t, i, s)
            }
            finally
            {
                this.lfe = !1;
                this.tY0 = void 0
            }
        }
    }
    async iY0(t, i)
    {
        var s = i.MapPanel;
        a = i.TimeLinePanel;
        n = this.oY0(t);
        0 === n.length || (await this.nY0(t, i, n, 0); this.eY0) || (await this.sY0(a.PlayShowAnimAsync()); this.eY0) || s.ShowScreenEffectInstant(t.ScreenEffect)
    }
    oY0(t)
    {
        return this.aY0(t).slice().sort((t, i) => t - i)
    }
    aY0(t)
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
    async hY0(t, i; s = 0)
    {
        var a;
        this.eY0 || s >= t.length || (a = t[s], await this.sY0(i(a)), await this.hY0(t, i, s + 1))
    }
    async lY0(t, i, s)
    {
        if (!this.eY0)
        {
            const n = s.MapPanel;
            s = s.View;
            t = QuestMultiLineConfig_1.QuestMultiLineConfig.GetBranchComponentGroupConfig(t);
            if (t)
            {
                var i = this._Y0(t.BranchComponents, i.UnlockComponent);
                a = i.filter(t => 1 === t.Type);
                i = i.filter(t => 1 !== t.Type);
                if (await this.hY0(a, async t => n.PlayComponentAppearAsync(t)), !(this.eY0 || (await this.hY0(a, async t => n.PlayPathAppearAsync(t)); this.eY0) || (await this.hY0(a, async t => n.PlayComponentMoveAlongPathAsync(t)); this.eY0) || (await this.hY0(i, async t => n.PlayComponentAppearAsync(t)); this.eY0)))
                {
                    a = t.ShownArea ?? [];
                    for (const h of a) n.ShowFightArea(h);
                    0 < a.length && await this.sY0(s.PlayFightLightAsync())
                }
            }
        }
    }
    async nY0(t, i, s, a)
    {
        var n;
        this.eY0 || a >= s.length || (n = s[a], await this.lY0(n, t, i); this.eY0) || await this.nY0(t, i, s, a + 1)
    }
    async rY0(t, i, s)
    {
        if (!this.eY0)
        {
            const n = s.MapPanel;
            var s = s.View;
            a = t.filter(t => 1 === t.Type);
            t = t.filter(t => 1 !== t.Type);
            if (await this.hY0(a, async t => n.PlayComponentAppearAsync(t)), !(this.eY0 || (await this.hY0(a, async t => n.PlayPathAppearAsync(t)); this.eY0) || (await this.hY0(a, async t => n.PlayComponentMoveAlongPathAsync(t)); this.eY0) || (await this.hY0(t, async t => n.PlayComponentAppearAsync(t)); this.eY0)))
            {
                for (const h of i) n.ShowFightArea(h);
                0 < i.length && await this.sY0(s.PlayFightLightAsync())
            }
        }
    }
    _Y0(t, i)
    {
        var s = [];
        for (const n of t)
        {
            var a = i.get(n);
            a && s.push(a)
        }
        return s
    }
    async sY0(t)
    {
        return Promise.race([t;
this.q$i])
    }
}
exports.QuestMultiLineAnimationSequencer = QuestMultiLineAnimationSequencer;
//# sourceMappingURL=QuestMultiLineAnimationSequencer.js.map
