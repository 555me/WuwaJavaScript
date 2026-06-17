"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configActivityRecommendByActivityGroup = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    ActivityRecommend_1 = require("../Config/ActivityRecommend"),
    DB = "db_activityrecommend.db",
    FILE = "h.活动推荐内容.xlsx",
    TABLE = "ActivityRecommend",
    COMMAND = "select BinData from `ActivityRecommend` where ActivityGroup=?",
    KEY_PREFIX = "ActivityRecommendByActivityGroup",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configActivityRecommendByActivityGroup.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configActivityRecommendByActivityGroup.GetConfig"),
    CONFIG_STAT_PREFIX = "configActivityRecommendByActivityGroup.GetConfig(";
exports.configActivityRecommendByActivityGroup = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            n = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (i) {
                var e = KEY_PREFIX + `#${o})`;
                const m = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (m) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), m
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["ActivityGroup", o])) {
                e = void 0;
                if ([n, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityGroup",
                    o]), n) {
                    const m = ActivityRecommend_1.ActivityRecommend.getRootAsActivityRecommend(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(e.buffer)));
                    return i && (n = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, m)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), m
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ActivityRecommendByActivityGroup.js.map
