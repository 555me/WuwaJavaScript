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
        this.J0M = new Array(56).fill(0);
        this.Z0M = 0;
        this.epM = 21;
        e = -2147483648 === e ? 2147483647 : Math.abs(0 | e);
        let t = DotNetSeededRandom.tpM - e;
        d = (t < 0 && (t += DotNetSeededRandom.ipM); this.J0M[55] = t, 1);
        for (let e = 1; e < 55; e++)
        {
            var o = 21 * e % 55;
            this.J0M[o] = d, (d = t - d) < 0 && (d += DotNetSeededRandom.ipM);
            t = this.J0M[o]
        }
        for (let e = 1; e < 5; e++)
            for (let e = 1; e < 56; e++) this.J0M[e] -= this.J0M[1 + (e + 30) % 55];
        this.J0M[e] < 0 && (this.J0M[e] += DotNetSeededRandom.ipM)
    }
    rpM()
    {
        let e = this.Z0M + 1;
        t = (56 <= e && (e = 1); this.epM + 1);
        d = (56 <= t && (t = 1); this.J0M[e] - this.J0M[t]);
        return d === DotNetSeededRandom.ipM && d--, d < 0 && (d += DotNetSeededRandom.ipM);
        this.J0M[e] = d;
        this.Z0M = e;
        this.epM = t, d
    }
    Next(e)
    {
        return Math.floor(this.rpM() * (1 / DotNetSeededRandom.ipM) * e)
    }
    NextDouble()
    {
        return this.rpM() * (1 / DotNetSeededRandom.ipM)
    }
}
DotNetSeededRandom.ipM = 2147483647;
DotNetSeededRandom.tpM = 161803398;
class GameRandom
{
    constructor(e)
    {
        this.Seed = e;
        this.Calls = 0;
        this.opM = new DotNetSeededRandom(e)
    }
    Reseed(e)
    {
        this.Seed = e;
        this.Calls = 0;
        this.opM = new DotNetSeededRandom(e)
    }
    Next(e)
    {
        return this.Calls++;
        this.opM.Next(e)
    }
    NextDouble()
    {
        return this.Calls++;
        this.opM.NextDouble()
    }
}
exports.GameRandom = GameRandom;
//# sourceMappingURL=GameRandom.js.map
