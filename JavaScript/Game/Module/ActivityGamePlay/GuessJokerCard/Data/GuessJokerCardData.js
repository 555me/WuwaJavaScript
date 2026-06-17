"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerCardData = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
class GuessJokerCardData
{

    constructor(t)
    {

        this.FFe = 0;
        this.Gmh = 0;
        this.Bjh = "";
        this.f8o = 0;
        this.c3f = !1;
        this.QNg = !1;
        this.Kdn = void 0;
        this.sLf = void 0;
        this.FFe = t;
        t = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerDeck(t);
        this.f8o = t.CardType;
        this.Gmh = t.CardNumber;
        this.Bjh = t.TexturePath
    }
    ChangeBlankValue(t)
    {

        2 === this.Type && t !== this.Id && 0 !== t && (t = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerDeck(t); this.Gmh = t.CardNumber; this.Bjh = t.TexturePath; this.c3f = !0; this.QNg = !0; this.Kdn = t)
    }
    IsChangedToJoker()
    {

        return 2 === this.Type && 1 === this.Kdn?.CardType
    }
    SetBelongPlayerType(t)
    {

        this.sLf = t
    }
    GetBelongPlayerType()
    {

        return this.sLf
    }
    IsBlank()
    {

        return 2 === this.Type
    }
    IsJoker()
    {

        return 1 === this.Type
    }
    HasChanged()
    {

        return this.c3f
    }
    GetChange()
    {

        var t = this.QNg;
        return this.QNg = !1, t
    }
    get Id()
    {

        return this.FFe
    }
    get Type()
    {

        return this.f8o
    }
    get Value()
    {

        return this.Gmh
    }
    get TexturePath()
    {

        return this.Bjh
    }
}
exports.GuessJokerCardData = GuessJokerCardData;
//# sourceMappingURL=GuessJokerCardData.js.map
