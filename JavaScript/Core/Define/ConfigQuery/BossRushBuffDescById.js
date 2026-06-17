"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configBossRushBuffDescById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    BossRushBuffDesc_1 = require("../Config/BossRushBuffDesc"),
    DB = "db_bossrushactivity.db",
    FILE = "b.bossrush活动.xlsx",
    TABLE = "BossRushBuffDesc",
    COMMAND = "select BinData from `BossRushBuffDesc` where Id=?",
    KEY_PREFIX = "BossRushBuffDescById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configBossRushBuffDescById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configBossRushBuffDescById.GetConfig"),
    CONFIG_STAT_PREFIX = "configBossRushBuffDescById.GetConfig(";
exports.configBossRushBuffDescById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            s = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (s) {
            if (n) {
                var t = KEY_PREFIX + `#${o})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (f) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (s = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                t = void 0;
                if ([s, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), s) {
                    const f = BossRushBuffDesc_1.BossRushBuffDesc.getRootAsBossRushBuffDesc(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(t.buffer)));
                    return n && (s = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(s, f)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=BossRushBuffDescById.js.map
