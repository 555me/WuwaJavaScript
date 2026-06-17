"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.RhythmShipSetData = exports.RhythmShipQuickSelectLevelData = exports.RHYTHMSHIP_MAX_DIFFICUTY_STAR =
    exports.rhythmShipRankNiaLightColor = exports.rhythmShipSettlementText = exports.rhythmShipDifficultyText = exports
    .rhythmShipLevelRatingSettlementTexture = exports.rhythmShipLevelRatingBgTexture = exports
    .RHYTHMSHIP_CAILBRATION_STOP_CIRCLE_SHOW_TIME = exports.RHYTHMSHIP_CAILBRATION_VIEW_MOVE_CIRCLE_MAX = exports
    .RHYTHMSHIP_CAILBRATION_LONG_CLICK_CHANGE_TIME = exports.RHYTHMSHIP_CAILBRATION_MAX_VALUE = exports
    .RHYTHMSHIP_RHYTHM_RANK_REQUEST_TIME = exports.RHYTHMSHIP_CAILBRATION_MOVE_TIME = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
exports.RHYTHMSHIP_CAILBRATION_MOVE_TIME = 3e3, exports.RHYTHMSHIP_RHYTHM_RANK_REQUEST_TIME = 1800, exports
    .RHYTHMSHIP_CAILBRATION_MAX_VALUE = exports.RHYTHMSHIP_CAILBRATION_MOVE_TIME / 10 / 2, exports
    .RHYTHMSHIP_CAILBRATION_LONG_CLICK_CHANGE_TIME = 100, exports.RHYTHMSHIP_CAILBRATION_VIEW_MOVE_CIRCLE_MAX = 1e3,
    exports.RHYTHMSHIP_CAILBRATION_STOP_CIRCLE_SHOW_TIME = 1e3, exports.rhythmShipLevelRatingBgTexture = {
        [Protocol_1.Aki.Protocol.leC.Proto_SSS]: "T_RhythmShipEndLevelBg03",
        [Protocol_1.Aki.Protocol.leC.Proto_SS]: "T_RhythmShipEndLevelBg03",
        [Protocol_1.Aki.Protocol.leC.Proto_S]: "T_RhythmShipEndLevelBg03",
        [Protocol_1.Aki.Protocol.leC.fqs]: "T_RhythmShipEndLevelBg01",
        [Protocol_1.Aki.Protocol.leC.Proto_B]: "T_RhythmShipEndLevelBg02",
        [Protocol_1.Aki.Protocol.leC.Proto_Undefined]: ""
    }, exports.rhythmShipLevelRatingSettlementTexture = {
        [Protocol_1.Aki.Protocol.leC.Proto_SSS]: "T_IconLevelSSS",
        [Protocol_1.Aki.Protocol.leC.Proto_SS]: "T_IconLevelSS",
        [Protocol_1.Aki.Protocol.leC.Proto_S]: "T_IconLevelS",
        [Protocol_1.Aki.Protocol.leC.fqs]: "T_IconLevelA",
        [Protocol_1.Aki.Protocol.leC.Proto_B]: "T_IconLevelB",
        [Protocol_1.Aki.Protocol.leC.Proto_Undefined]: ""
    }, exports.rhythmShipDifficultyText = {
        [1]: "RhythmShipLevelDifficultyEasy",
        2: "RhythmShipLevelDifficultyMiddle",
        3: "RhythmShipLevelDifficultyDifficulty"
    }, exports.rhythmShipSettlementText = {
        [0]: "Miss",
        1: "OK",
        2: "Good",
        3: "Great",
        4: "Perfect"
    }, exports.rhythmShipRankNiaLightColor = {
        [1]: UE.Color.FromHex("FFF59EFF"),
        2: UE.Color.FromHex("99E6FFFF"),
        3: UE.Color.FromHex("D3974EFF"),
        0: UE.Color.FromHex("FFFFFFFF")
    }, exports.RHYTHMSHIP_MAX_DIFFICUTY_STAR = 9;
class RhythmShipQuickSelectLevelData {
    constructor() {
        this.TitleText = "", this.LevelConfig = 0
    }
}
exports.RhythmShipQuickSelectLevelData = RhythmShipQuickSelectLevelData;
class RhythmShipSetData {
    constructor() {
        this.Text = "", this.Type = 0, this.BtnCallBack = void 0
    }
}
exports.RhythmShipSetData = RhythmShipSetData;
//# sourceMappingURL=RhythmShipDefine.js.map
