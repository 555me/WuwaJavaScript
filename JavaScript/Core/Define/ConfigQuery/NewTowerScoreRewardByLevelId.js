"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configNewTowerScoreRewardByLevelId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    NewTowerScoreReward_1 = require("../Config/NewTowerScoreReward"),
    DB = "db_newtower.db",
    FILE = "x.3.0新爬塔.xlsx",
    TABLE = "NewTowerScoreReward",
    COMMAND = "select BinData from `NewTowerScoreReward` where Level=?",
    KEY_PREFIX = "NewTowerScoreRewardByLevelId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configNewTowerScoreRewardByLevelId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configNewTowerScoreRewardByLevelId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configNewTowerScoreRewardByLevelId.GetConfigList(";
exports.configNewTowerScoreRewardByLevelId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (e, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${e})`),
            i = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (o) {
                var t = KEY_PREFIX + `#${e})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (a) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair)) {
                const a = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["Level", e])) break;
                    var r = void 0;
                    if ([i, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Level", e]), !
                        i) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    r = NewTowerScoreReward_1.NewTowerScoreReward.getRootAsNewTowerScoreReward(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(r.buffer)));
                    a.push(r)
                }
                return o && (t = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, a, a.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=NewTowerScoreRewardByLevelId.js.map
