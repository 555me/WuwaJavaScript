"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configTowerSeasonRewardByDifficulty = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    TowerSeasonReward_1 = require("../Config/TowerSeasonReward"),
    DB = "db_tower.db",
    FILE = "p.爬塔新.xlsx",
    TABLE = "TowerSeasonReward",
    COMMAND = "select BinData from `TowerSeasonReward` where Difficulty = ?",
    KEY_PREFIX = "TowerSeasonRewardByDifficulty",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configTowerSeasonRewardByDifficulty.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configTowerSeasonRewardByDifficulty.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configTowerSeasonRewardByDifficulty.GetConfigList(";
exports.configTowerSeasonRewardByDifficulty = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            e = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (i) {
                var t = KEY_PREFIX + `#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (a) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const a = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["Difficulty", o]))
                        break;
                    var f = void 0;
                    if ([e, f] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Difficulty",
                            o]), !e) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    f = TowerSeasonReward_1.TowerSeasonReward.getRootAsTowerSeasonReward(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(f.buffer)));
                    a.push(f)
                }
                return i && (t = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, a, a.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=TowerSeasonRewardByDifficulty.js.map
