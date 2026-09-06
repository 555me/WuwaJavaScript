"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeGameplay = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class MatchThreeGameplay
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
    get Board()
    {
        return this.board()
    }
    get TurnCount()
    {
        return this.turncount()
    }
    get Goal()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.goalLength(); this.goal, this)
    }
    get EnvironmentDesc()
    {
        return this.environmentdesc()
    }
    get Enviroments()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.enviromentsLength(); this.enviromentsKey; this.enviromentsValue, this)
    }
    enviromentsKey(t)
    {
        return this.enviroments(t)?.key()
    }
    enviromentsValue(t)
    {
        return this.enviroments(t)?.value()
    }
    get ExchangeEnergy()
    {
        return this.exchangeenergy()
    }
    get PointerDownTimeThreshold()
    {
        return this.pointerdowntimethreshold()
    }
    get ValidMoveTimeThreshold()
    {
        return this.validmovetimethreshold()
    }
    get FillRules()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.fillrulesLength(); this.fillrules, this)
    }
    get SpecialTiles()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.specialtilesLength(); this.specialtiles, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMatchThreeGameplay(t, i)
    {
        return (i || new MatchThreeGameplay).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    board()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    turncount()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetGoalAt(t)
    {
        return this.goal(t)
    }
    goal(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    goalLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    goalArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    environmentdesc(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetEnviromentsAt(t, i)
    {
        return this.enviroments(t)
    }
    enviroments(t, i)
    {
        var s = this.J7.__offset(this.z7, 14);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    enviromentsLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    exchangeenergy()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    pointerdowntimethreshold()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 500
    }
    validmovetimethreshold()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 7e3
    }
    GetFillrulesAt(t)
    {
        return this.fillrules(t)
    }
    fillrules(t)
    {
        var i = this.J7.__offset(this.z7, 22);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    fillrulesLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    fillrulesArray()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetSpecialtilesAt(t)
    {
        return this.specialtiles(t)
    }
    specialtiles(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    specialtilesLength()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    specialtilesArray()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.MatchThreeGameplay = MatchThreeGameplay;
//# sourceMappingURL=MatchThreeGameplay.js.map
