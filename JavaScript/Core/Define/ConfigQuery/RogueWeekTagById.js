"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRogueWeekTagById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RogueWeekTag_1 = require("../Config/RogueWeekTag"),
    DB = "db_weeklyrogue.db",
    FILE = "r.肉鸽周常.xlsx",
    TABLE = "RogueWeekTag",
    COMMAND = "select BinData from `RogueWeekTag` where Id=?",
    KEY_PREFIX = "RogueWeekTagById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRogueWeekTagById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configRogueWeekTagById.GetConfig"),
    CONFIG_STAT_PREFIX = "configRogueWeekTagById.GetConfig(";
exports.configRogueWeekTagById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            g = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (g) {
            if (e) {
                var i = KEY_PREFIX + `#${o})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (t) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), t
            }
            if (g = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                i = void 0;
                if ([g, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), g) {
                    const t = RogueWeekTag_1.RogueWeekTag.getRootAsRogueWeekTag(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(i.buffer)));
                    return e && (g = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(g, t)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RogueWeekTagById.js.map
