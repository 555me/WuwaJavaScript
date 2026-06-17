"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerRoleData = void 0;
class GuessJokerRoleData
{

    constructor(t, s)
    {

        this.j2f = 1;
        this.$2f = 0;
        this.N$f = 0;
        this.j2f = t;
        this.$2f = s;
        this.N$f = s
    }
    RemoveHp(t)
    {

        let s = this.$2f - t;
        (s = s < 0 ? 0 : s) > this.N$f && (s = this.N$f);
        this.$2f = s
    }
    SetHp(t)
    {

        let s = t < 0 ? 0 : t;
        t > this.N$f && (s = this.N$f);
        this.$2f = s
    }
    GetHp()
    {

        return this.$2f
    }
    GetMaxHp()
    {

        return this.N$f
    }
    GetPlayerType()
    {

        return this.j2f
    }
}
exports.GuessJokerRoleData = GuessJokerRoleData;
//# sourceMappingURL=GuessJokerRoleData.js.map
