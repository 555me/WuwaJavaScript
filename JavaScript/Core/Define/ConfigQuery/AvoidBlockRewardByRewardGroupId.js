"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configAvoidBlockRewardByRewardGroupId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    AvoidBlockReward_1 = require("../Config/AvoidBlockReward"),
    DB = "db_avoidblock.db",
    FILE = "d.躲避方块.xlsx",
    TABLE = "AvoidBlockReward",
    COMMAND = "select BinData from `AvoidBlockReward` where RewardGroupId=?",
    KEY_PREFIX = "AvoidBlockRewardByRewardGroupId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configAvoidBlockRewardByRewardGroupId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configAvoidBlockRewardByRewardGroupId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configAvoidBlockRewardByRewardGroupId.GetConfigList(";
exports.configAvoidBlockRewardByRewardGroupId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            t = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (i) {
                var e = KEY_PREFIX + `#${o})`;
                const d = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (d) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), d
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const d = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["RewardGroupId", o]))
                        break;
                    var r = void 0;
                    if ([t, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["RewardGroupId",
                            o
                        ]), !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    r = AvoidBlockReward_1.AvoidBlockReward.getRootAsAvoidBlockReward(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(r.buffer)));
                    d.push(r)
                }
                return i && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, d, d.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), d
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=AvoidBlockRewardByRewardGroupId.js.map
