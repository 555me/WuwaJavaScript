"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configEncircleChallengeGroupByDay = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    EncircleChallengeGroup_1 = require("../Config/EncircleChallengeGroup"),
    DB = "db_encircle.db",
    FILE = "j.界面围剿.xlsx",
    TABLE = "EncircleChallengeGroup",
    COMMAND = "select BinData from `EncircleChallengeGroup` where ActivityId=? AND OpenDay=?",
    KEY_PREFIX = "EncircleChallengeGroupByDay",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configEncircleChallengeGroupByDay.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configEncircleChallengeGroupByDay.GetConfig"),
    CONFIG_STAT_PREFIX = "configEncircleChallengeGroupByDay.GetConfig(";
exports.configEncircleChallengeGroupByDay = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, o, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n}#${o})`),
            t = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (e) {
                var C = KEY_PREFIX + `#${n}#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(C);
                if (a) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(
                    handleId, !0, ...logPair, ["ActivityId", n], ["OpenDay", o])) {
                C = void 0;
                if ([t, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", n], [
                        "OpenDay", o
                    ]), t) {
                    const a = EncircleChallengeGroup_1.EncircleChallengeGroup.getRootAsEncircleChallengeGroup(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(C.buffer)));
                    return e && (t = KEY_PREFIX + `#${n}#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=EncircleChallengeGroupByDay.js.map
