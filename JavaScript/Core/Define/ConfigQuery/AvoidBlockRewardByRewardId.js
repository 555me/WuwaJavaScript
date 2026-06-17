"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configAvoidBlockRewardByRewardId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    AvoidBlockReward_1 = require("../Config/AvoidBlockReward"),
    DB = "db_avoidblock.db",
    FILE = "d.躲避方块.xlsx",
    TABLE = "AvoidBlockReward",
    COMMAND = "select BinData from `AvoidBlockReward` where RewardId=?",
    KEY_PREFIX = "AvoidBlockRewardByRewardId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configAvoidBlockRewardByRewardId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configAvoidBlockRewardByRewardId.GetConfig"),
    CONFIG_STAT_PREFIX = "configAvoidBlockRewardByRewardId.GetConfig(";
exports.configAvoidBlockRewardByRewardId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            e = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (i) {
                var t = KEY_PREFIX + `#${o})`;
                const d = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (d) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), d
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["RewardId", o])) {
                t = void 0;
                if ([e, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["RewardId", o]),
                    e) {
                    const d = AvoidBlockReward_1.AvoidBlockReward.getRootAsAvoidBlockReward(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(t.buffer)));
                    return i && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, d)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), d
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=AvoidBlockRewardByRewardId.js.map
