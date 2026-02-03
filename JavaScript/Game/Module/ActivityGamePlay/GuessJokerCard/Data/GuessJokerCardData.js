"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerCardData = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
class GuessJokerCardData {
    constructor(t) {
        this.FFe = 0, this.Gmh = 0, this.Bjh = "", this.f8o = 0, this.u3f = !1, this.YFg = !1, this.Kdn = void 0, this.nLf = void 0, this.FFe = t;
        t = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerDeck(t);
        this.f8o = t.CardType, this.Gmh = t.CardNumber, this.Bjh = t.TexturePath
    }
    ChangeBlankValue(t) {
        2 === this.Type && t !== this.Id && 0 !== t && (t = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerDeck(t), this.Gmh = t.CardNumber, this.Bjh = t.TexturePath, this.u3f = !0, this.YFg = !0, this.Kdn = t)
    }
    IsChangedToJoker() {
        return 2 === this.Type && 1 === this.Kdn?.CardType
    }
    SetBelongPlayerType(t) {
        this.nLf = t
    }
    GetBelongPlayerType() {
        return this.nLf
    }
    IsBlank() {
        return 2 === this.Type
    }
    IsJoker() {
        return 1 === this.Type
    }
    HasChanged() {
        return this.u3f
    }
    GetChange() {
        var t = this.YFg;
        return this.YFg = !1, t
    }
    get Id() {
        return this.FFe
    }
    get Type() {
        return this.f8o
    }
    get Value() {
        return this.Gmh
    }
    get TexturePath() {
        return this.Bjh
    }
}
exports.GuessJokerCardData = GuessJokerCardData;
//# sourceMappingURL=GuessJokerCardData.js.map