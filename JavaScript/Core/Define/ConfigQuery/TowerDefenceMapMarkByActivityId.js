"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configTowerDefenceMapMarkByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    TowerDefenceMapMark_1 = require("../Config/TowerDefenceMapMark"),
    DB = "db_towerdefense.db",
    FILE = "l.联机塔防活动.xlsx",
    TABLE = "TowerDefenceMapMark",
    COMMAND = "select BinData from `TowerDefenceMapMark` where ActivityId = ?",
    KEY_PREFIX = "TowerDefenceMapMarkByActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configTowerDefenceMapMarkByActivityId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configTowerDefenceMapMarkByActivityId.GetConfig"),
    CONFIG_STAT_PREFIX = "configTowerDefenceMapMarkByActivityId.GetConfig(";
exports.configTowerDefenceMapMarkByActivityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (e, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e})`),
            t = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (o) {
                var i = KEY_PREFIX + `#${e})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (a) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["ActivityId", e])) {
                i = void 0;
                if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", e]),
                    t) {
                    const a = TowerDefenceMapMark_1.TowerDefenceMapMark.getRootAsTowerDefenceMapMark(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return o && (t = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=TowerDefenceMapMarkByActivityId.js.map
