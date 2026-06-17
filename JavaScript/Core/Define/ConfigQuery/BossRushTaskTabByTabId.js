"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configBossRushTaskTabByTabId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    BossRushTaskTab_1 = require("../Config/BossRushTaskTab"),
    DB = "db_bossrushactivity.db",
    FILE = "b.bossrush活动.xlsx",
    TABLE = "BossRushTaskTab",
    COMMAND = "select BinData from `BossRushTaskTab` where TabId=?",
    KEY_PREFIX = "BossRushTaskTabByTabId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configBossRushTaskTabByTabId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configBossRushTaskTabByTabId.GetConfig"),
    CONFIG_STAT_PREFIX = "configBossRushTaskTabByTabId.GetConfig(";
exports.configBossRushTaskTabByTabId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var a = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            i = (a?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (n) {
                var s = KEY_PREFIX + `#${o})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(s);
                if (t) return a?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), t
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["TabId", o])) {
                s = void 0;
                if ([i, s] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["TabId", o]), i) {
                    const t = BossRushTaskTab_1.BossRushTaskTab.getRootAsBossRushTaskTab(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(s.buffer)));
                    return n && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, t)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), a?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        a?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=BossRushTaskTabByTabId.js.map
