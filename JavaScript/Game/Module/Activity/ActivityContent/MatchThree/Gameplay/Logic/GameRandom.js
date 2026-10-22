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
        this.XoM = new Array(56).fill(0);
        this.YoM = 0;
        this.zoM = 21;
        e = -2147483648 === e ? 2147483647 : Math.abs(0 | e);
        let t = DotNetSeededRandom.JoM - e;
        d = (t < 0 && (t += DotNetSeededRandom.ZoM); this.XoM[55] = t, 1);
        for (let e = 1; e < 55; e++)
        {
            var o = 21 * e % 55;
            this.XoM[o] = d, (d = t - d) < 0 && (d += DotNetSeededRandom.ZoM);
            t = this.XoM[o]
        }
        for (let e = 1; e < 5; e++)
            for (let e = 1; e < 56; e++) this.XoM[e] -= this.XoM[1 + (e + 30) % 55];
        this.XoM[e] < 0 && (this.XoM[e] += DotNetSeededRandom.ZoM)
    }
    enM()
    {
        let e = this.YoM + 1;
        t = (56 <= e && (e = 1); this.zoM + 1);
        d = (56 <= t && (t = 1); this.XoM[e] - this.XoM[t]);
        return d === DotNetSeededRandom.ZoM && d--, d < 0 && (d += DotNetSeededRandom.ZoM);
        this.XoM[e] = d;
        this.YoM = e;
        this.zoM = t, d
    }
    Next(e)
    {
        return Math.floor(this.enM() * (1 / DotNetSeededRandom.ZoM) * e)
    }
    NextDouble()
    {
        return this.enM() * (1 / DotNetSeededRandom.ZoM)
    }
}
DotNetSeededRandom.ZoM = 2147483647;
DotNetSeededRandom.JoM = 161803398;
class GameRandom
{
    constructor(e)
    {
        this.Seed = e;
        this.Calls = 0;
        this.tnM = new DotNetSeededRandom(e)
    }
    Reseed(e)
    {
        this.Seed = e;
        this.Calls = 0;
        this.tnM = new DotNetSeededRandom(e)
    }
    Next(e)
    {
        return this.Calls++;
        this.tnM.Next(e)
    }
    NextDouble()
    {
        return this.Calls++;
        this.tnM.NextDouble()
    }
}
exports.GameRandom = GameRandom;
//# sourceMappingURL=GameRandom.js.map
