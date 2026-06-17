"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRegressBonusRewardByIdAndGrade = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RegressBonusReward_1 = require("../Config/RegressBonusReward"),
    DB = "db_regressactivity.db",
    FILE = "h.回流活动(新).xlsx",
    TABLE = "RegressBonusReward",
    COMMAND = "select BinData from `RegressBonusReward` where Id=? And Grade=?",
    KEY_PREFIX = "RegressBonusRewardByIdAndGrade",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRegressBonusRewardByIdAndGrade.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configRegressBonusRewardByIdAndGrade.GetConfig"),
    CONFIG_STAT_PREFIX = "configRegressBonusRewardByIdAndGrade.GetConfig(";
exports.configRegressBonusRewardByIdAndGrade = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, e, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o}#${e})`),
            r = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (r) {
            if (n) {
                var t = KEY_PREFIX + `#${o}#${e})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (a) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (r = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, e, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(
                    handleId, !0, ...logPair, ["Id", o], ["Grade", e])) {
                t = void 0;
                if ([r, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o], ["Grade",
                        e
                    ]), r) {
                    const a = RegressBonusReward_1.RegressBonusReward.getRootAsRegressBonusReward(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return n && (r = KEY_PREFIX + `#${o}#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(r, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RegressBonusRewardByIdAndGrade.js.map
