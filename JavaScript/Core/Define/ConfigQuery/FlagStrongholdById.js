"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configFlagStrongholdById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    FlagStronghold_1 = require("../Config/FlagStronghold"),
    DB = "db_flagchallenge.db",
    FILE = "c.插旗活动局外.xlsx",
    TABLE = "FlagStronghold",
    COMMAND = "select BinData from `FlagStronghold` where Id=?",
    KEY_PREFIX = "FlagStrongholdById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configFlagStrongholdById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configFlagStrongholdById.GetConfig"),
    CONFIG_STAT_PREFIX = "configFlagStrongholdById.GetConfig(";
exports.configFlagStrongholdById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            g = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (g) {
            if (n) {
                var i = KEY_PREFIX + `#${o})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (e) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (g = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                i = void 0;
                if ([g, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), g) {
                    const e = FlagStronghold_1.FlagStronghold.getRootAsFlagStronghold(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(i.buffer)));
                    return n && (g = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(g, e)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=FlagStrongholdById.js.map
