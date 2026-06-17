"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSheriffZoneById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SheriffZone_1 = require("../Config/SheriffZone"),
    DB = "db_sheriff.db",
    FILE = "m.明慎台系统.xlsx",
    TABLE = "SheriffZone",
    COMMAND = "select BinData from `SheriffZone` where Id=?",
    KEY_PREFIX = "SheriffZoneById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSheriffZoneById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSheriffZoneById.GetConfig"),
    CONFIG_STAT_PREFIX = "configSheriffZoneById.GetConfig(";
exports.configSheriffZoneById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            i = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (n) {
                var f = KEY_PREFIX + `#${o})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(f);
                if (t) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), t
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                f = void 0;
                if ([i, f] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), i) {
                    const t = SheriffZone_1.SheriffZone.getRootAsSheriffZone(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(f.buffer)));
                    return n && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, t)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SheriffZoneById.js.map
