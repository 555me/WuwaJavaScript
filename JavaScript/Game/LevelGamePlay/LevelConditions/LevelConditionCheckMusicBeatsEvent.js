"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckMusicBeatsEvent = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    LevelConditionCenter_1 = require("./LevelConditionCenter");
class LevelConditionCheckMusicBeatsEvent extends LevelGeneralBase_1.LevelConditionBase {
    CheckNew(t, e, n) {
        if (t) {
            let e = n;
            if (10 === (e = 11 === n?.Type ? n.GetContextByType(10) : e)
                ?.Type) {
                var n = e.Params,
                    o = n[0],
                    n = n[1];
                if (t.MusicEvent.Type === o) {
                    if (7 === n) return Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelCondition", 79,
                        "[音乐节拍] 触发音乐开始行为", ["MusicEventType", o]), !0;
                    if (8 === n) {
                        var i = LevelConditionCenter_1.LevelConditionCenter.GetMusicBeatCounter(o);
                        if (!i) return !1;
                        var n = t.MusicEvent.BeatType,
                            r = ConfigManager_1.ConfigManager.MusicBeatTypeConfig.GetMusicBeatTypeConfig(n);
                        if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 79,
                            "[音乐节拍] 音乐配置不存在", ["BeatType", n]), !1;
                        switch (r.BeatConfigType) {
                            case "LoopBeat":
                                if (this.tFd(i, r)) return !0;
                                break;
                            case "SpecialBeat":
                                if (this.iFd(i, r)) return !0;
                                break;
                            default:
                                Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 79,
                                    "[音乐节拍] 不支持的节拍规则", ["BeatConfigType", r.BeatConfigType])
                        }
                    }
                }
            }
        }
        return !1
    }
    tFd(e, t) {
        var n, o = t.BeatConfig;
        return 2 !== o.length ? (Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 79,
            "[音乐节拍] 不合法的节拍配置", ["BeatType", t.BeatType]), !1) : (n = o[0], o = o[1], n <= e && (e - n) %
            o == 0 && (LevelConditionCenter_1.LevelConditionCenter.MusicBeatLogOpen && Log_1.Log
            .CheckInfo() && Log_1.Log.Info("LevelCondition", 79, "[音乐节拍] 触发节拍行为", ["MusicType", t
                    .MusicType], ["BeatType", t.BeatType], ["StartBeatIndex", n], ["BeatInterval", o], [
                        "BeatCount", e
                    ]), !0))
    }
    iFd(e, t) {
        for (const n of t.BeatConfig)
            if (e === n) return LevelConditionCenter_1.LevelConditionCenter.MusicBeatLogOpen && Log_1.Log
                .CheckInfo() && Log_1.Log.Info("LevelCondition", 79, "[音乐节拍] 触发节拍行为", ["MusicType", t
                    .MusicType
                ], ["BeatType", t.BeatType], ["BeatCount", e]), !0;
        return !1
    }
}
exports.LevelConditionCheckMusicBeatsEvent = LevelConditionCheckMusicBeatsEvent;
//# sourceMappingURL=LevelConditionCheckMusicBeatsEvent.js.map
