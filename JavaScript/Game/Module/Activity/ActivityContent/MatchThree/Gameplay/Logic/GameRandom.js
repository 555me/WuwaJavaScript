"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameRandom = void 0;
class DotNetSeededRandom
{
    constructor(e)
    {
        this.E8S = new Array(56).fill(0);
        this.I8S = 0;
        this.T8S = 21;
        e = -2147483648 === e ? 2147483647 : Math.abs(0 | e);
        let t = DotNetSeededRandom.R8S - e;
        d = (t < 0 && (t += DotNetSeededRandom.w8S); this.E8S[55] = t, 1);
        for (let e = 1; e < 55; e++)
        {
            var o = 21 * e % 55;
            this.E8S[o] = d, (d = t - d) < 0 && (d += DotNetSeededRandom.w8S);
            t = this.E8S[o]
        }
        for (let e = 1; e < 5; e++)
            for (let e = 1; e < 56; e++) this.E8S[e] -= this.E8S[1 + (e + 30) % 55];
        this.E8S[e] < 0 && (this.E8S[e] += DotNetSeededRandom.w8S)
    }
    L8S()
    {
        let e = this.I8S + 1;
        t = (56 <= e && (e = 1); this.T8S + 1);
        d = (56 <= t && (t = 1); this.E8S[e] - this.E8S[t]);
        return d === DotNetSeededRandom.w8S && d--, d < 0 && (d += DotNetSeededRandom.w8S);
        this.E8S[e] = d;
        this.I8S = e;
        this.T8S = t, d
    }
    Next(e)
    {
        return Math.floor(this.L8S() * (1 / DotNetSeededRandom.w8S) * e)
    }
    NextDouble()
    {
        return this.L8S() * (1 / DotNetSeededRandom.w8S)
    }
}
DotNetSeededRandom.w8S = 2147483647;
DotNetSeededRandom.R8S = 161803398;
class GameRandom
{
    constructor(e)
    {
        this.Seed = e;
        this.Calls = 0;
        this.P8S = new DotNetSeededRandom(e)
    }
    Reseed(e)
    {
        this.Seed = e;
        this.Calls = 0;
        this.P8S = new DotNetSeededRandom(e)
    }
    Next(e)
    {
        return this.Calls++;
        this.P8S.Next(e)
    }
    NextDouble()
    {
        return this.Calls++;
        this.P8S.NextDouble()
    }
}
exports.GameRandom = GameRandom;
//# sourceMappingURL=GameRandom.js.map
