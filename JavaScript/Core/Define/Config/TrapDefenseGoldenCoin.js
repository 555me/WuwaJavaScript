"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseGoldenCoin = void 0;
class TrapDefenseGoldenCoin
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get Id()
    {

        return this.id()
    }
    get TemplateId()
    {

        return this.templateid()
    }
    get SimpleCombatSubtypeId()
    {

        return this.simplecombatsubtypeid()
    }
    get AbsorbGold()
    {

        return this.absorbgold()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsTrapDefenseGoldenCoin(t, e)
    {

        return (e || new TrapDefenseGoldenCoin).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    templateid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    simplecombatsubtypeid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    absorbgold()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.TrapDefenseGoldenCoin = TrapDefenseGoldenCoin;
//# sourceMappingURL=TrapDefenseGoldenCoin.js.map
