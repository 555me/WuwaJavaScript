"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerSettleFailView = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LoginDefine_1 = require("../../../Login/Data/LoginDefine"),
    GuessJokerSettleViewBase_1 = require("./GuessJokerSettleViewBase");
class GuessJokerSettleFailView extends GuessJokerSettleViewBase_1.GuessJokerSettleViewBase {
    GetWinnerName() {
        return ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetPlayerNameByType(1)
    }
    GetNpcPokerState() {
        return 9
    }
    GetEmojiTexturePath() {
        var e, r = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetLevelId(),
            r = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerLevelById(r);
        return void 0 === r || (e = ModelManager_1.ModelManager.WorldLevelModel.Sex === LoginDefine_1.ELoginSex
            .Girl ? 1 : 0, void 0 === (r = r.FailEmojiPath[e])) ? "" : r
    }
    GetDescText() {
        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetLevelId(),
            e = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerLevelById(e);
        if (void 0 === e) return "";
        var r, a, e = e.FailText,
            t = ModelManager_1.ModelManager.GuessJokerGamePlayModel.RoundNumber;
        let n = 0,
            o = "";
        for ([r, a] of Object.entries(e)) Number(r) >= t && (0 === n || Number(r) < n) && (n = Number(r), o =
        a);
        return 0 === n ? e.get(0) : o
    }
    GetViewName() {
        return "GuessJokerSettleFailView"
    }
}
exports.GuessJokerSettleFailView = GuessJokerSettleFailView;
//# sourceMappingURL=GuessJokerSettleFailView.js.map
