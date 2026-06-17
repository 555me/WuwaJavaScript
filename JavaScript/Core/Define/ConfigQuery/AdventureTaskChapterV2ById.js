"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configAdventureTaskChapterV2ById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    AdventureTaskChapterV2_1 = require("../Config/AdventureTaskChapterV2"),
    DB = "db_newplayersupportactivityv2.db",
    FILE = "x.新手开拓任务活动.xlsx",
    TABLE = "AdventureTaskChapterV2",
    COMMAND = "select BinData from `AdventureTaskChapterV2` where Id=?",
    KEY_PREFIX = "AdventureTaskChapterV2ById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configAdventureTaskChapterV2ById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configAdventureTaskChapterV2ById.GetConfig"),
    CONFIG_STAT_PREFIX = "configAdventureTaskChapterV2ById.GetConfig(";
exports.configAdventureTaskChapterV2ById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (t, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${t})`),
            o = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (o) {
            if (e) {
                var i = KEY_PREFIX + `#${t})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (a) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (o = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", t])) {
                i = void 0;
                if ([o, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", t]), o) {
                    const a = AdventureTaskChapterV2_1.AdventureTaskChapterV2.getRootAsAdventureTaskChapterV2(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return e && (o = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(o, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=AdventureTaskChapterV2ById.js.map
